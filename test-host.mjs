import assert from 'node:assert/strict'
import { mkdtemp, mkdir, writeFile, stat } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { apply, drainPendingDeletes } from './index.js'

/** A temp sessions root that looks like the JSONL backend's layout. */
async function layout() {
  const root = await mkdtemp(join(tmpdir(), 'bnv-workspace-'))
  const project = join(root, '--C-proj--')
  const ids = ['session-a', 'session-b', 'session-a-child']
  const files = new Map()
  for (const id of ids) {
    const dir = join(project, id)
    await mkdir(dir, { recursive: true })
    const file = join(dir, 'session.v4.jsonl.zstd')
    await writeFile(file, 'x')
    files.set(id, file)
  }
  return { root, project, files }
}

function fakeCtx(env) {
  const state = {
    live: new Set(),
    flaky: new Set(),
    files: env.files,
    snapshots: [
      { header: { id: 'session-a' } },
      { header: { id: 'session-b' } },
      { header: { id: 'session-a-child', parentSession: 'session-a' } },
    ],
    detached: [],
    emitted: [],
    deletedWorkspace: undefined,
    command: undefined,
  }
  const workspace = {
    id: 'ws-1',
    title: 'Proj',
    sessionIds: ['session-a', 'session-b'],
    detachSession: async (id) => { state.detached.push(id) },
  }
  const ctx = {
    effect: (callback) => callback(),
    commands: {
      register: (definition) => { state.command = definition; return () => {} },
    },
    sessionPersistence: {
      list: async () => state.snapshots,
      stat: async id => (state.files.has(id) ? { location: { path: state.files.get(id) } } : undefined),
      open: async (id, access) => {
        if (access !== 'write') return { close: async () => {} }
        if (state.flaky.delete(id)) {
          const error = new Error('owned once')
          error.name = 'SessionAlreadyOwnedError'
          throw error
        }
        if (state.live.has(id)) {
          const error = new Error('owned')
          error.name = 'SessionAlreadyOwnedError'
          throw error
        }
        if (!state.files.has(id)) {
          const error = new Error('missing')
          error.name = 'SessionPersistenceNotFoundError'
          throw error
        }
        return { close: async () => {} }
      },
    },
    workspaceRegistry: {
      get: id => (id === 'ws-1' ? workspace : undefined),
      list: () => [workspace],
      delete: async (id) => { state.deletedWorkspace = id },
      unpinSession: async () => {},
      unarchiveSession: async () => {},
    },
    emit: (name, id) => { state.emitted.push(id) },
  }
  apply(ctx)
  const invoke = rawInput => state.command.handler({ rawInput })
  return { state, invoke, ctx }
}

async function exists(path) {
  try { await stat(path); return true } catch { return false }
}

// A chat is erased with its subagent descendants, and its references are dropped.
{
  const env = await layout()
  process.env.BNV_WORKSPACE_QUEUE = join(env.root, 'queue.json')
  const { state, invoke } = fakeCtx(env)
  const result = await invoke(' session session-a')
  assert.equal(result.kind, 'success', JSON.stringify(result))
  assert.match(result.text, /permanently/)
  assert.equal(await exists(join(env.project, 'session-a')), false)
  assert.equal(await exists(join(env.project, 'session-a-child')), false)
  assert.equal(await exists(join(env.project, 'session-b')), true)
  assert.deepEqual(state.emitted.sort(), ['session-a', 'session-a-child'])
  assert.deepEqual(state.detached, ['session-a'])
}

// A writer released right after switching chats is retried, not rejected.
{
  const env = await layout()
  process.env.BNV_WORKSPACE_QUEUE = join(env.root, 'queue.json')
  const { state, invoke } = fakeCtx(env)
  state.flaky.add('session-a')
  const result = await invoke(' session session-a')
  assert.equal(result.kind, 'success', JSON.stringify(result))
  assert.equal(await exists(join(env.project, 'session-a')), false)
}

// A held chat is queued; the next plugin activation erases it.
{
  const env = await layout()
  process.env.BNV_WORKSPACE_QUEUE = join(env.root, 'queue.json')
  const { state, invoke, ctx } = fakeCtx(env)
  state.live.add('session-a-child')
  const result = await invoke(' session session-a ru')
  assert.equal(result.kind, 'success')
  assert.match(result.text, /очеред/)
  assert.equal(await exists(join(env.project, 'session-a')), true)
  assert.equal(await exists(join(env.project, 'session-a-child')), true)
  state.live.clear()
  await drainPendingDeletes(ctx)
  assert.equal(await exists(join(env.project, 'session-a')), false)
  assert.equal(await exists(join(env.project, 'session-a-child')), false)
}

// A project erases every chat it accounts for, then its registration, keeping the folder.
{
  const env = await layout()
  process.env.BNV_WORKSPACE_QUEUE = join(env.root, 'queue.json')
  const { state, invoke } = fakeCtx(env)
  const result = await invoke(' project ws-1')
  assert.equal(result.kind, 'success', JSON.stringify(result))
  assert.match(result.text, /deleted permanently/)
  assert.match(result.text, /3/)
  for (const id of ['session-a', 'session-a-child', 'session-b']) {
    assert.equal(await exists(join(env.project, id)), false, id)
  }
  assert.equal(await exists(env.project), true)
  assert.equal(state.deletedWorkspace, 'ws-1')
}

// A held project is queued; the next activation erases it.
{
  const env = await layout()
  process.env.BNV_WORKSPACE_QUEUE = join(env.root, 'queue.json')
  const { state, invoke, ctx } = fakeCtx(env)
  state.live.add('session-b')
  const result = await invoke(' project ws-1 ru')
  assert.equal(result.kind, 'success')
  assert.match(result.text, /очеред/)
  assert.equal(await exists(join(env.project, 'session-a')), true)
  assert.equal(state.deletedWorkspace, undefined)
  state.live.clear()
  await drainPendingDeletes(ctx)
  for (const id of ['session-a', 'session-a-child', 'session-b']) {
    assert.equal(await exists(join(env.project, id)), false, id)
  }
  assert.equal(state.deletedWorkspace, 'ws-1')
}

// Malformed input never reaches storage.
{
  const env = await layout()
  process.env.BNV_WORKSPACE_QUEUE = join(env.root, 'queue.json')
  const { invoke } = fakeCtx(env)
  const result = await invoke(' session ../../etc')
  assert.equal(result.kind, 'error')
}

console.log('host self-check ok')
