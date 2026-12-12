# Themes for shared chat/project styles — design

## Goal

Add a **Themes** block to the General tab that stores and applies the
**shared chat style**, the **shared project style** (`styles.chat` and
`styles.project`), the **selected-chat style** (`chatStyle`), the
**sidebar background** (`sidebarColor` / `sidebarTransparency`), the
**topbar mode**, and **row spacing**. Built-in
Light and Dark presets, save current, export one theme to JSON, import a
theme JSON.

## Scope (what a theme contains)

```json
{
  "kind": "bnv-workspace-theme",
  "version": 1,
  "name": "My theme",
  "chat": { "case": "none", "font": "none", "weight": "none", "color": "#e5e7eb", "colorCustom": "#e5e7eb", "size": "100", "tracking": "none", "indent": "8" },
  "project": { "...same shape..." },
  "chatStyle": { "case": "none", "...": "same shape, or null when no selected-chat style is set" },
  "topbar": "compact",
  "rowGap": "2",
  "sidebarColor": "#f5f5f5",
  "sidebarTransparency": "0",
  "mainColor": "#1f2937"
}
```

A theme **does** contain the selected-chat style (`chatStyle`) and the General
settings **topbar** and **rowGap**; it **never** contains:

- per-row icons or per-row colors (`icons.v1`, `item-colors.v1`)
- unrelated UI state (`dialog`, `notice`)

## Semantics

- **Light / Dark** set the **sidebar background**, the name color, and the
  **main color for other sidebar text/icons**, while preserving the rest of the
  current shared style (font, size, case, weight, tracking, indent):
  - Light: background `#f5f5f5`, dark text `#1f2937`, main color `#1f2937`
  - Dark: background `#000000`, light text `#e5e7eb`, main color `#e5e7eb`
- Applying a saved theme writes `styles.chat`, `styles.project`,
  `chatStyle`, `topbar`, `rowGap`, `sidebarColor`, `sidebarTransparency`, and
  `mainColor`; applying a built-in theme keeps the current font/size/etc. and
  replaces only the color, background, and main color.
  The selected-chat style from the theme is applied too (or cleared when the
  theme has `null`).
- Saving current captures the shared styles, the selected-chat style, and the
  sidebar background as they are at that moment.
- Export is available per saved theme and for the current shared styles.
  Import adds a user theme; it does not apply automatically.

## Storage

New key: `dsh.bnv-workspace.themes.v1`

```js
{ version: 1, themes: [...], presets: { light: {...}, dark: {...} } }
```

Limits: at most 30 themes, names 1–40 characters after control-character
stripping, imported file at most 64 KiB. Corrupt storage loads as an empty list.
Storage failures surface the existing storage notice and leave the old data
untouched.

## Built-in themes

`Light` and `Dark` have code defaults, but on first run the plugin snapshots
the **current shared style** into `presets.light` and `presets.dark`:

- Light forces the light background `#f5f5f5` and dark name/main color `#1f2937`;
- Dark forces the black background `#000000` and light name/main color `#e5e7eb`.

Other current style fields (font, size, case, weight, tracking, indent) are
kept, so both themes carry the current settings and survive reloads.

The built-in **bnv** is a snapshot of the current scheme with no forced colors:
it captures the current shared styles, selected-chat style, topbar, row gap,
sidebar background/transparency, and main color into `presets.bnv`.

`presetsVersion: 5` creates the bnv preset and refreshes Light once from the
current settings when this version first loads. Saving a theme whose name is
`Light`/`Светлая`, `Dark`/`Тёмная`, or `bnv` updates that built-in preset from
the current Workspace settings instead of creating a user theme, so any
snapshot can be refreshed on demand.

## Import validation

Reject with a localized error when:

- the file is larger than 64 KiB or not text/JSON;
- the root is not an object, `kind !== "bnv-workspace-theme"`, or
  `version !== 1`;
- `chat`/`project` are not objects;
- after normalization there is no usable style (normalization already fixes
  size, indent, color, font, and unknown values).

Sanitize: take only `case, font, weight, color, colorCustom, size, tracking,
indent`, run `normalizeStyle`, strip control characters from the name, use
`Imported theme` when the name is empty, and enforce the list limit.

## UI (General tab, above the topbar row)

- Section label **Themes**.
- Two built-in preview cards with `Aa` samples and an Apply button; the
  currently matching theme is marked.
- Saved themes list: name, `Apply`, `Export`, `Delete`.
- Save current: a text input and `Save current` button; Enter also saves;
  empty name shows an inline error.
- `Import theme` (file input) and `Export current` buttons.
- Errors inline; success/import feedback through the existing notice toast.
- Add `themes` to the store so the section re-renders on save/import/delete.

## Acceptance

1. Applying Light sets the sidebar background to `#f5f5f5`, the shared name
   colors to dark text, and the selected-chat style from the preset, preserving
   the other current shared style settings; topbar and row gap are restored
   from the theme; icons and item colors stay unchanged.
2. Saving current creates a theme whose `chat`/`project` equal the current
   shared styles; it survives a page reload.
3. Exporting a saved theme produces the JSON above with only the theme-owned
   style and background fields.
4. Importing that JSON adds an equivalent theme; importing malformed JSON adds
   nothing and shows an error.
5. A corrupt `themes.v1` value does not break the settings page.
