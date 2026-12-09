/**
 * Host half: one human command that erases a chat, or a project and every chat
 * inside it, from disk. No DSH seam deletes stored session files, so this
 * plugin removes the session-owned directory and then forgets every durable
 * reference to the erased ids (workspace account, pin, archive).
 *
 * The Client passes its active language as the last argument, because Host
 * command results are plain text and the Client shows them verbatim.
 */
import { rm } from 'node:fs/promises'
import { descendantsOf, safeSessionArtifact } from './safety.js'

export const name = 'bnv-workspace'
export const inject = ['commands', 'sessionPersistence', 'workspaceRegistry']

const SAFE_ID = /^[A-Za-z0-9][A-Za-z0-9._-]{0,199}$/
const PLAIN_ID = /^[A-Za-z0-9_-]{1,160}$/

const TEXT = {
  en: {
    usage: 'Usage: /bnv-delete session <id> | project <id>',
    projectMissing: 'Project not found.',
    openOne: 'This chat is still held by DSH (open in another window or running in the background). Close it or restart DSH and try again.',
    openMany: count => `A chat held by DSH is part of this deletion (${count}). Close it or restart DSH and try again.`,
    chatDone: erased => `Chat deleted permanently: ${erased} log${erased === 1 ? '' : 's'} erased.`,
    projectDone: (title, chats, erased) => `Project “${title}” deleted permanently: ${chats} chat${chats === 1 ? '' : 's'} erased, ${erased} log${erased === 1 ? '' : 's'}. The project folder on disk was left untouched.`,
  },
  ru: {
    usage: 'Использование: /bnv-delete session <id> | project <id>',
    projectMissing: 'Проект не найден.',
    openOne: 'Этот чат всё ещё удерживается DSH (открыт в другом окне или выполняется в фоне). Закройте его или перезапустите DSH и повторите.',
    openMany: count => `Среди удаляемых есть чат, удерживаемый DSH (${count}). Закройте его или перезапустите DSH и повторите.`,
    chatDone: erased => `Чат удалён навсегда: стёрто журналов — ${erased}.`,
    projectDone: (title, chats, erased) => `Проект «${title}» удалён навсегда: стёрто чатов — ${chats}, журналов — ${erased}. Папка проекта на диске не тронута.`,
  },
}

/** @param {import('@deepseek-ai/cordis').Context} ctx */
export function apply(ctx) {
  ctx.effect(() => ctx.commands.register({
    name: 'bnv-delete',
    description: 'Permanently delete a chat or a project with every chat inside',
    recordInput: false,
    input: { hint: 'session <id> | project <id>' },
    handler: invocation => run(ctx, invocation.rawInput),
  }), 'bnv-workspace: permanent delete command')
}

/** @param {string} rawInput */
async function run(ctx, rawInput) {
  const [verb, id, language] = String(rawInput ?? '').trim().split(/\s+/)
  const text = language === 'ru' ? TEXT.ru : TEXT.en
  if (verb === undefined || id === undefined || !SAFE_ID.test(id)) return fail(text.usage)
  if (verb === 'session') return eraseChat(ctx, id, text)
  if (verb === 'project') return eraseProject(ctx, id, text)
  return fail(text.usage)
}

async function eraseChat(ctx, id, text) {
  try {
    const snapshots = await storedSessions(ctx)
    const ids = [id, ...descendantsOf(snapshots, id)]
    const held = await heldByWriter(ctx, ids)
    if (held.length > 0) return fail(openMessage(text, held.length))
    // Detach before the log disappears: workspace membership is derived from
    // the stored header, so a deleted session could keep a dangling id.
    await forgetReferences(ctx, ids)
    const erased = await eraseAll(ctx, ids)
    for (const candidate of ids) ctx.emit('api-session/removed', candidate)
    return ok(text.chatDone(erased))
  } catch (error) {
    return fail(messageOf(error))
  }
}

async function eraseProject(ctx, id, text) {
  try {
    const registry = ctx.workspaceRegistry
    const workspace = registry.get(id)
    if (workspace === undefined) return fail(text.projectMissing)
    const snapshots = await storedSessions(ctx)
    const ids = new Set()
    for (const root of workspace.sessionIds) {
      ids.add(root)
      for (const descendant of descendantsOf(snapshots, root)) ids.add(descendant)
    }
    const targets = [...ids]
    const held = await heldByWriter(ctx, targets)
    if (held.length > 0) return fail(openMessage(text, held.length))
    for (const candidate of targets) {
      await registry.unpinSession(candidate)
      await registry.unarchiveSession(candidate)
    }
    for (const workspaceRow of registry.list()) {
      const members = new Set(workspaceRow.sessionIds)
      for (const candidate of targets) {
        if (members.has(candidate)) await workspaceRow.detachSession(candidate)
      }
    }
    const erased = await eraseAll(ctx, targets)
    await registry.delete(id)
    for (const candidate of targets) ctx.emit('api-session/removed', candidate)
    return ok(text.projectDone(workspace.title, targets.length, erased))
  } catch (error) {
    return fail(messageOf(error))
  }
}

async function storedSessions(ctx) {
  const snapshots = await ctx.sessionPersistence.list()
  return new Map(snapshots.map(snapshot => [snapshot.header.id, snapshot]))
}

/**
 * A chat is deletable only when no writer owns its log. The in-memory session
 * store is too broad: a merely retained or background-loaded session is not an
 * open chat, and refusing on it blocks ordinary deletion.
 * @param {string[]} ids
 * @returns {Promise<string[]>} ids whose log still has a write owner.
 */
async function heldByWriter(ctx, ids) {
  const held = []
  for (const id of ids) {
    let owned = false
    // Switching chats releases the previous view's writer asynchronously;
    // retry briefly so an immediately-following deletion does not lose that race.
    for (let attempt = 0; attempt < 12; attempt++) {
      try {
        const handle = await ctx.sessionPersistence.open(id, 'write')
        await handle.close()
        owned = false
        break
      } catch (error) {
        if (error?.name === 'SessionAlreadyOwnedError') {
          owned = true
          await new Promise(resolve => setTimeout(resolve, 150))
          continue
        }
        // A stored id can be absent from persistence while an agent still holds
        // it; that case must not abort the whole deletion.
        if (error?.name === 'SessionPersistenceNotFoundError') {
          owned = false
          break
        }
        throw error
      }
    }
    if (owned) held.push(id)
  }
  return held
}

async function eraseAll(ctx, ids) {
  let erased = 0
  for (const id of ids) {
    if (!PLAIN_ID.test(id)) continue
    const snapshot = await ctx.sessionPersistence.stat(id)
    const dir = safeSessionArtifact(snapshot?.location?.path)
    if (dir === null) continue
    await rm(dir, { recursive: true, force: true })
    erased += 1
  }
  return erased
}

async function forgetReferences(ctx, ids) {
  const registry = ctx.workspaceRegistry
  for (const id of ids) {
    await registry.unpinSession(id)
    await registry.unarchiveSession(id)
  }
  for (const workspace of registry.list()) {
    const members = new Set(workspace.sessionIds)
    for (const id of ids) {
      if (members.has(id)) await workspace.detachSession(id)
    }
  }
}

function openMessage(text, count) {
  return count === 1 ? text.openOne : text.openMany(count)
}

function ok(text) {
  return { kind: 'success', text }
}

function fail(text) {
  return { kind: 'error', text }
}

function messageOf(error) {
  return error instanceof Error ? error.message : String(error)
}
