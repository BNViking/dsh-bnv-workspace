import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { descendantsOf, safeSessionArtifact } from './safety.js'

const W = 'C:/Users/BNViking/.dsh/sessions/--C-Users-BNViking-Projects--'

// Only one stored log file inside a session-owned directory is erasable.
assert.equal(safeSessionArtifact(`${W}/session-abc/session.v4.jsonl.zstd`), resolve(W, 'session-abc'))
assert.equal(safeSessionArtifact(`${W}/session-abc/session.jsonl`), resolve(W, 'session-abc'))
assert.equal(safeSessionArtifact(`${W}/session-abc/notes.txt`), null)
assert.equal(safeSessionArtifact(`${W}/notes.txt`), null)
assert.equal(safeSessionArtifact(`${W}/session-abc/../session-def/session.v4.jsonl.zstd`), resolve(W, 'session-def'))
assert.equal(safeSessionArtifact(undefined), null)
assert.equal(safeSessionArtifact(''), null)

// Descendants come from stored parent links only; the root is excluded.
const snap = (id, parent) => ({ header: parent === undefined ? { id } : { id, parentSession: parent } })
const byId = new Map([
  ['a', snap('a')],
  ['b', snap('b', 'a')],
  ['c', snap('c', 'b')],
  ['d', snap('d')],
  ['e', snap('e', 'd')],
])
assert.deepEqual(new Set(descendantsOf(byId, 'a')), new Set(['b', 'c']))
assert.deepEqual(new Set(descendantsOf(byId, 'd')), new Set(['e']))
assert.deepEqual(descendantsOf(byId, 'c'), [])
assert.deepEqual(descendantsOf(byId, 'missing'), [])

console.log('safety self-check ok')
