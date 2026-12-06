/**
 * Pure helpers for permanent deletion: which stored file may be erased, and
 * which persisted sessions hang below one session. Kept separate from the
 * command so they can be checked without a Harness process.
 */
import { basename, dirname, resolve } from 'node:path'

const SESSION_FILE = /^session(?:\.v\d+)?\.jsonl(?:\.zstd)?$/
const SESSION_DIR = /^session-[A-Za-z0-9._-]{1,180}$/

/**
 * The session-owned directory to erase, or null when the path is not exactly
 * one file inside a session directory (`<root>/<project>/<session>/session*.jsonl*`).
 * @param {string} file - absolute stored log path.
 * @returns {string | null} the directory to remove.
 */
export function safeSessionArtifact(file) {
  if (typeof file !== 'string' || file.length === 0) return null
  if (!SESSION_FILE.test(basename(file))) return null
  const dir = resolve(dirname(file))
  if (!SESSION_DIR.test(basename(dir))) return null
  return dir
}

/**
 * Every stored session below one root, breadth-first, excluding the root.
 * @param {Map<string, { header: { id: string, parentSession?: string } }>} byId - every stored snapshot by id.
 * @param {string} rootId - the session whose descendants to collect.
 * @returns {string[]} descendant ids.
 */
export function descendantsOf(byId, rootId) {
  const children = new Map()
  for (const snapshot of byId.values()) {
    const parent = snapshot.header.parentSession
    if (parent === undefined) continue
    const list = children.get(parent)
    if (list === undefined) children.set(parent, [snapshot.header.id])
    else list.push(snapshot.header.id)
  }
  const out = []
  const stack = [...(children.get(rootId) ?? [])]
  while (stack.length > 0) {
    const id = stack.pop()
    out.push(id)
    stack.push(...(children.get(id) ?? []))
  }
  return out
}
