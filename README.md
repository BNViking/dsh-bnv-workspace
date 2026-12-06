# Sidebar names and permanent delete

A local DSH bundle for the workspace sidebar with two independent parts.

## Name display (global)

**Settings → BNV WorkSpace** holds the shared look of every chat title and
every project title. The page states that these settings are common to all
chats and all projects. It has three tabs — **General**, then **Projects**, then
**Chats**. The last two store their settings separately, apply instantly, and
are kept in the browser's `localStorage`:

- case: as is / uppercase / lowercase / capitalize
- font: as in DSH / monospace / serif, or any installed family (Arial, Times New
  Roman, …) picked from the list; the list is filled from the system's local
  fonts when the browser exposes them, with a common-font fallback
- weight: as is / medium / bold
- color: as in DSH / accent / muted, or any custom text color picked with the swatch
- size: 60 % to 130 % in 10 % steps
- letter spacing: as is / narrow / wide

**Reset** (right of a separator, after a confirmation) returns the active tab to
the DSH default. With no changes the sidebar looks exactly like the shipped one.

### General: panel top menu

The **General** tab chooses the sidebar's top menu. **Default** keeps the
shipped row: a wide New session button above the panel sections. **Compact**
puts New session as a single icon right after the DeepSeek logo and leaves a
row of the panel section icons in that same top row — icons only, no labels,
each opening its panel. The built-in panel list and its More menu are hidden in
compact mode; the collapsed rail keeps the shipped panel icons. Compact is the
default for a fresh install; the choice is stored in `localStorage`.

The compact top row is right-aligned: New session, the panel icons, and a
Settings icon that replaces the sidebar-foot account launcher and opens the
Settings panel.

The sidebar's built-in **Workspaces** section title is displayed as
**Projects** (Russian: **Проекты**); the flat-list title is left untouched.

All plugin text follows the active DSH language: Russian when DSH runs in
Russian, English for every other language.

### Icons (per row)

A chat row's **...** menu and a project header's **...** menu both offer
**Customize view…** (RU: **Настроить вид…**), which assigns an icon and a text
color to that exact chat or project:
pick one of the built-in glyphs, upload an image (downscaled to 64 px and stored
as a data URL), or remove the icon. The dialog only sets the icon — the label
styling lives in Settings and is shared (the per-row color overrides it for that
row only). A chat icon renders in the row's
leading seat while the row is idle; a project icon replaces the folder glyph of
that project's header. Icons live in the browser's `localStorage` and disappear
with a deleted row.

## Permanent delete

- A chat row's **...** menu offers **Delete permanently…** after the built-in
  actions.
- A project header's **...** menu offers the same action.

Each action asks for confirmation in its own dialog, then erases the
session-owned directories of the chat and every subagent session below it from
`<DSH_HOME>/sessions/...`, drops the ids from pin, archive, and project
accounts, and — for a project — removes its registration from
`storages/workspace.json`. The project folder on disk is never touched.

### Limitations

- A chat that is currently open cannot be erased: the Host keeps a writer on
  its log. The action refuses and asks you to switch to another chat first.
- The plugin has no private Client-to-Host channel, so it uses the
  authenticated `/api` RPC through the built-in `bnv-delete` command. The
  command lifecycle is recorded in the chat that is open when you delete
  something, and that chat must stay open for the action to run.
- Attachment blobs live in a separate store (`~/.dsh/attachments`) and are not
  swept, and derived search indexes may briefly retain an erased chat until
  their next reconciliation.

## Requirements

DSH with the JSONL session persistence backend and the workspace registry
(`sessions`, `sessionPersistence`, `workspaceRegistry`, `commands`). Without
them the Host half stays inactive.
