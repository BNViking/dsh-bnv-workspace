# BNV WorkSpace — technical details

English · [Русский ниже](#русский)

## Shape

BNV WorkSpace is one DSH bundle with two halves:

| Half | Entry | Responsibilities |
|---|---|---|
| Host | `index.js` (ESM) | registers the `/bnv-delete` command; reads `sessionPersistence`, `sessions`, `workspaceRegistry`; erases session log directories; emits `api-session/removed` |
| Client | `client.js` (browser artifact) | registers slots, renders UI, keeps settings in `localStorage`, calls the Host through `remote.commands` |
| Shared | `safety.js` (pure) | validates log paths and finds subagent descendants |

There is no build step: `client.js` is loaded as-is through `window.__ModuleLoader__`, and its module id must equal the package name.

## Client slots

| Slot | Id | Role |
|---|---|---|
| `shell.overlay` | `bnv-overlay` | `<style>`, dialogs, toast |
| `settings.section` + `settings.section.icon` | `bnv-workspace-appearance` | settings page and its nav glyph |
| `sidebar.session.row.leading` | `bnv-chat-icon` | per-chat icon |
| `sidebar.session.action` (HOC) | `bnv-compact-topbar` | hides the shipped New session row in compact mode |
| `sidebar.workspaces.session.menu.item` | `bnv-appearance-session`, `bnv-delete-forever` | chat row menu items |
| `contextMenus` for `workspace`, `contextMenu.icon` | `bnv-workspace.row-actions`, `bnv-workspace.appearance`, `bnv-workspace.trash` | project header menu items and icons |
| `sidebar.brand.name` (dynamic) | no id, `priority: -1` | compact button row: New session, panel icons, Settings |
| `settings.launcher` (dynamic) | no id, `priority: -1` | captures `openSettings`; hides the shipped account launcher in compact mode |

The two dynamic registrations exist only while the compact top bar is selected; on “Default” they are disposed and the shipped wordmark/account row return.

## State

One module-level store drives the UI:

```js
{ styles, themes, icons, itemColors, topbar, dialog, notice }
```

`useSnapshot()` subscribes components to `listeners`; every mutation goes through `update(patch)`. Persistence keys:

| Key | Schema |
|---|---|
| `dsh.bnv-workspace.styles.v2` | `{ chat: Style, project: Style }`; `Style = { case, font, weight, color, colorCustom, size, tracking, indent }` |
| `dsh.bnv-workspace.themes.v1` | `{ version: 1, themes: [...], presets: { light: {...}, dark: {...}, bnv: {...} }, presetsVersion: 5 }`; max 30 themes |
| `dsh.bnv-workspace.icons.v1` | `{ sessions: { id: 'builtin:star' \| 'data:…' }, projects: { … } }` |
| `dsh.bnv-workspace.item-colors.v1` | `{ sessions: { id: '#rrggbb' }, projects: { … } }` |
| `dsh.bnv-workspace.general.v2` | `{ topbar, rowGap, sidebarColor, sidebarTransparency, mainColor }` |

`font` is `none`, `mono`, `serif`, or `family:<installed family>`. Compact is the default when the key is absent.

Themes contain the shared `chat`/`project` styles, the selected-chat style (`chatStyle`), `topbar`, `rowGap`, the sidebar background (`sidebarColor`, `sidebarTransparency`), and the main chrome color (`mainColor`). Applying a saved theme writes `styles.v2` through `saveStyles`, `selected-chat-style.v1` through `saveChatStyle`, the General fields through `saveTopbar`, `saveRowGap`, `saveSidebar`, and `saveMainColor`; built-in Light/Dark presets carry a snapshot of all of those (Light forces `#f5f5f5` + `#1f2937`, Dark forces `#000000` + `#e5e7eb`). On first run the current styles and General fields are snapshotted into `presets.light`, `presets.dark`, and (without forced colors) `presets.bnv`; `presetsVersion: 5` creates the bnv preset from the current scheme and refreshes Light once from the current settings. Saving a theme named `Light`/`Светлая`, `Dark`/`Тёмная`, or `bnv` refreshes that built-in preset from the current settings instead of adding a user theme. `icons.v1` and `item-colors.v1` are untouched. `mainColor` scopes `--dsw-alias-label-primary/secondary/tertiary` to the sidebar root through generated CSS. Export JSON is `{ kind: 'bnv-workspace-theme', version: 1, name, chat, project, chatStyle, topbar, rowGap, sidebarColor, sidebarTransparency, mainColor }`; import is size-limited to 64 KiB and normalizes each style through `normalizeStyle`.

## CSS pipeline

One `<style>` element contains the base CSS followed by generated rules:

```text
CSS + nameCss(styles) + projectIconCss(icons) + itemColorCss(itemColors)
```

Selectors target the stable row attributes:

- chat title: `[data-row-key="session:<id>"] > span:nth-child(2)`;
- project title: `[data-row-key="workspace:<id>"] > span:nth-child(3)`;
- per-row color rules are appended last, so they win over the shared color;
- project icons replace the folder cell through `mask` (built-in glyphs) or `background` (uploaded images).

## Deletion

`/bnv-delete session <id> [ru|en]`
`/bnv-delete project <id> [ru|en]`

Chat flow: list snapshots → collect the chat and every descendant by `header.parentSession` → refuse if any of them is live → unpin/unarchive/detach from projects → `rm` each log directory → emit `api-session/removed` per id.

Project flow: read the workspace → collect `sessionIds` plus descendants → refuse if any is live → unpin/unarchive → detach from every workspace → `rm` log directories → delete the workspace record → emit `api-session/removed` per id.

Path safety: `safeSessionArtifact` accepts only `<root>/<project>/session-…/session[.vN].jsonl[.zstd]`, normalizes with `path.resolve`, and rejects anything else.

What remains after deletion: the project folder on disk, attachments, other plugins’ usage data, and search-index rows until DSH reconciles them.

## Compact top bar

- The HOC returns a marker span; CSS hides the now-empty shipped New session row.
- Buttons are rendered inside `sidebar.brand.name`, which lives inside the brand button.
- Panel icons are read from live `sidebar.panellist` registrations (labels are thunks), rendered through the `sidebar.panel.icon` factory, and highlighted with `usePanelInfo`.
- Right alignment is measured at runtime: a `useLayoutEffect` shifts the button group with `translateX` to the brand button’s right edge (the shipped `brandIdentity` has a `transform`, which breaks absolute positioning).
- The shipped vertical panel list is hidden by a CSS rule scoped to `html[data-bnv-topbar="compact"]`; the collapsed rail keeps its icons.

## Lifecycle

All registrations, intervals, and subscriptions return disposers. The workspace title rename (“Workspaces” → “Projects”) is a 300 ms poll that replaces the matching localized text inside `[data-sidebar-workspace-header]` and restores it on dispose. Locale dictionaries are registered under the `bnv-workspace` namespace; if DSH is not Russian, the chain falls back to English. Host code changes require a DSH restart; client changes require a page reload.

---

## Русский

## Форма

BNV WorkSpace — один DSH-bundle из двух половин:

| Половина | Точка входа | Ответственность |
|---|---|---|
| Host | `index.js` (ESM) | команда `/bnv-delete`; читает `sessionPersistence`, `sessions`, `workspaceRegistry`; стирает каталоги журналов; emits `api-session/removed` |
| Client | `client.js` (браузерный артефакт) | регистрирует слоты, рисует UI, хранит настройки в `localStorage`, вызывает Host через `remote.commands` |
| Общий | `safety.js` (чистые функции) | проверка путей журналов и поиск подсессий |

Шага сборки нет: `client.js` грузится как есть через `window.__ModuleLoader__`, а id модуля обязан совпадать с именем пакета.

## Слоты клиента

| Слот | id | Роль |
|---|---|---|
| `shell.overlay` | `bnv-overlay` | `<style>`, диалоги, тост |
| `settings.section` + `settings.section.icon` | `bnv-workspace-appearance` | страница настроек и её глиф в навигации |
| `sidebar.session.row.leading` | `bnv-chat-icon` | иконка чата |
| `sidebar.session.action` (HOC) | `bnv-compact-topbar` | в компакте скрывает штатную строку новой сессии |
| `sidebar.workspaces.session.menu.item` | `bnv-appearance-session`, `bnv-delete-forever` | пункты меню чата |
| `contextMenus` для `workspace`, `contextMenu.icon` | `bnv-workspace.row-actions`, `bnv-workspace.appearance`, `bnv-workspace.trash` | пункты меню проекта и их иконки |
| `sidebar.brand.name` (динамически) | без id, `priority: -1` | компактный ряд: новая сессия, иконки разделов, «Настройки» |
| `settings.launcher` (динамически) | без id, `priority: -1` | перехватывает `openSettings`; в компакте скрывает штатный аккаунт |

Обе динамические регистрации живут только при выбранной компактной шапке; при «Обычном» снимаются, и возвращаются вордмарк и аккаунт.

## Состояние

UI питается одним модульным store:

```js
{ styles, icons, itemColors, topbar, dialog, notice }
```

`useSnapshot()` подписывает компоненты на `listeners`; любое изменение идёт через `update(patch)`. Ключи хранения:

| Ключ | Схема |
|---|---|
| `dsh.bnv-workspace.styles.v2` | `{ chat: Style, project: Style }`; `Style = { case, font, weight, color, colorCustom, size, tracking }` |
| `dsh.bnv-workspace.icons.v1` | `{ sessions: { id: 'builtin:star' \| 'data:…' }, projects: { … } }` |
| `dsh.bnv-workspace.item-colors.v1` | `{ sessions: { id: '#rrggbb' }, projects: { … } }` |
| `dsh.bnv-workspace.general.v2` | `{ topbar: 'compact' \| 'default' }` |

`font` — `none`, `mono`, `serif` или `family:<установленное семейство>`. Если ключа нет, компакт включён по умолчанию.

## CSS-конвейер

Один `<style>` содержит базовый CSS и сгенерированные правила:

```text
CSS + nameCss(styles) + projectIconCss(icons) + itemColorCss(itemColors)
```

Селекторы опираются на стабильные атрибуты строк:

- подпись чата: `[data-row-key="session:<id>"] > span:nth-child(2)`;
- подпись проекта: `[data-row-key="workspace:<id>"] > span:nth-child(3)`;
- персональные цвета идут последними и перекрывают общий цвет;
- иконки проекта заменяют ячейку папки через `mask` (встроенные глифы) или `background` (загруженные картинки).

## Удаление

`/bnv-delete session <id> [ru|en]`
`/bnv-delete project <id> [ru|en]`

Чат: снимки списка → сам чат и все потомки по `header.parentSession` → отказ, если кто-то живой → снять закрепление/архив/привязку → `rm` каталогов → `api-session/removed` по каждому id.

Проект: запись workspace → `sessionIds` плюс потомки → отказ, если кто-то живой → снять закрепления/архивы → отвязать от всех проектов → `rm` каталогов → удалить запись проекта → `api-session/removed` по каждому id.

Безопасность пути: `safeSessionArtifact` принимает только `<root>/<project>/session-…/session[.vN].jsonl[.zstd]`, нормализует через `path.resolve` и всё остальное отвергает.

Что остаётся после удаления: папка проекта на диске, вложения, usage-данные других плагинов и строки поискового индекса до сверки DSH.

## Компактная шапка

- HOC возвращает маркер; CSS скрывает опустевшую штатную строку новой сессии.
- Кнопки рендерятся в `sidebar.brand.name`, внутри кнопки бренда.
- Иконки разделов читаются из живых регистраций `sidebar.panellist` (ярлыки — thunk), рисуются через фабрику `sidebar.panel.icon` и подсвечиваются `usePanelInfo`.
- Правое выравнивание измеряется на месте: `useLayoutEffect` сдвигает группу `translateX` к правому краю кнопки бренда (у штатного `brandIdentity` есть `transform`, из-за которого абсолютное позиционирование не работает).
- Штатный вертикальный список скрыт правилом под `html[data-bnv-topbar="compact"]`; в свёрнутом рельсе иконки остаются.

## Жизненный цикл

Все регистрации, интервалы и подписки возвращают disposer. Переименование «Рабочие пространства» → «Проекты» — опрос раз в 300 мс: подменяет совпадающий локализованный текст внутри `[data-sidebar-workspace-header]` и возвращает его при выгрузке. Словари локали регистрируются в неймспейсе `bnv-workspace`; если DSH не на русском, цепочка уходит в английский. Правки Host требуют перезапуска DSH, правки клиента — перезагрузки страницы.
