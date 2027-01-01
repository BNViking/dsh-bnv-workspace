# BNV WorkSpace

[![CI](https://github.com/BNViking/dsh-bnv-workspace/actions/workflows/ci.yml/badge.svg)](https://github.com/BNViking/dsh-bnv-workspace/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/@bnviking/dsh-bnv-workspace.svg)](https://www.npmjs.com/package/@bnviking/dsh-bnv-workspace)
![platform](https://img.shields.io/badge/platform-DSH%20web%20%7C%20desktop-blue)

English · [Русский ниже](#русский)

## What it gives you

BNV WorkSpace turns the DeepSeek Harness sidebar into a tidy workspace: readable chat and project names, a compact top bar, per-row icons and colors, and truly permanent deletion of chats and projects.

- **Styled names** — case, font family (any installed family), weight, color (10 presets or any custom one), size 60–130 %, letter spacing, and a chat indent (0–16 px), configured separately for all chats and all projects. The left icon follows the title color. The Chats tab also styles whichever chat is open; the style follows the selection.
- **Themes** — built-in Light (light sidebar, dark names), Dark (black sidebar, light names), and bnv (the current scheme) presets, save the current Workspace settings (styles, selected-chat style, topbar, spacing, background, main color) as a named theme, apply saved themes, and export/import a theme as JSON.
- **Compact top bar** — one right-aligned row with the logo, New session, the panel section icons (Plugins, Automation tasks, Context overview, …), and Settings. The shipped vertical panel list and the wide New session row are hidden; the collapsed rail keeps its icons. General also controls the spacing between sidebar rows (−16–16 px), the sidebar background color/transparency, and the main color of sidebar text/icons that are not chat/project names.
- **Per-row identity** — the “…” menu of a chat or a project offers **Customize view…**: a built-in icon, an emoji, your own image (downscaled to 64 px), and a text color that overrides the shared one for that row only.
- **Permanent deletion** — **Delete forever…** erases the chat log (and every subagent session) from disk, or a project with all chats inside. There is no trash and no undo; the project folder on disk is left untouched.
- **“Projects” naming** — the shipped “Workspaces” section title is displayed as “Projects”.
- **Russian and English UI** — Russian when DSH is Russian, English otherwise.

## Install

Inside DeepSeek Harness open **Plugins → Add plugin** and paste:

```text
@bnviking/dsh-bnv-workspace
```

The same operation from the plugin manager:

```text
plugin_manager action=install_bundle target="@bnviking/dsh-bnv-workspace"
```

Reload the page if the sidebar does not change immediately. Settings live under **Settings → BNV WorkSpace**; compact mode is the default.

## Screenshots

Compact top bar — New session, panel sections, and Settings, right-aligned before the sidebar toggle:

![Compact top bar with New session, panel icons, and Settings](https://raw.githubusercontent.com/BNViking/dsh-bnv-workspace/v1.0.2/assets/compact-topbar.png)

## Network and files

- **No network requests, no telemetry.** The plugin works entirely on the machine.
- Settings are stored in the browser profile’s `localStorage`: `dsh.bnv-workspace.styles.v2`, `dsh.bnv-workspace.icons.v1`, `dsh.bnv-workspace.item-colors.v1`, `dsh.bnv-workspace.general.v2`.
- Deletion removes session log directories under `~/.dsh/sessions/<project>/<session>/` and cleans the matching references in `~/.dsh/storages/workspace.json`.
- Deletion **does not** remove the project folder on disk, attachments, usage ledgers of other plugins, or search-index rows; those are listed under Limitations.
- Deleting runs as the built-in command `/bnv-delete` in the currently open chat, so that chat’s log keeps a command row.

## Compatibility

- DeepSeek Harness **0.3.0-rc.5** (`engines.dsh: ^0.3.0-rc.3`) with the Web client, JSONL session persistence, the workspace registry, and the commands service. Tested on Windows; other desktop platforms are expected but not verified.
- Node.js **20 or newer** for the Host half (DSH ships its own runtime).
- Local Font Access API is optional: when the browser does not grant it, a common-font fallback list is used.
- The plugin depends on DSH internal slot names, `data-row-key` attributes, and a few CSS hooks; a DSH update can break the presentation until the selectors are adjusted.

## Limitations

- A chat still held by DSH (its agent is cached by the running process, or it is open in another window) is queued for deletion and erased on the next DSH start.
- Deletion needs at least one open chat and leaves the `/bnv-delete …` command row in it.
- Attachments, third-party usage data, and the search index are not cleaned; the “forever” scope is the session logs and the workspace registry.
- Per-row customization covers icon and text color only; font, size, case, and weight are shared per area.
- No trash, no undo, no backups.
- UI localization is Russian/English only; other locales fall back to English.

## License

MIT — see [LICENSE](LICENSE). Third-party notices are in [NOTICE](NOTICE).

## Catalog permission

This project authorizes [DSH Plugin](https://dsh-plugin.org/) to list this repository and display its plugin information.
本项目授权 [DSH Plugin](https://dsh-plugin.org/) 收录本仓库，并在该站展示插件信息。

---

## Русский

## Что это даёт

BNV WorkSpace превращает боковую панель DeepSeek Harness в аккуратное рабочее место: читаемые имена чатов и проектов, компактная верхняя строка, иконки и цвета отдельных строк и безвозвратное удаление чатов и проектов.

- **Оформление имён** — регистр, шрифт (любое установленное семейство), толщина, цвет (10 готовых или свой), размер 60–130 %, межбуквенный интервал и отступ чатов (0–16 px); настраивается отдельно для всех чатов и всех проектов. Иконка слева окрашивается в цвет названия. Во вкладке «Чаты» есть подраздел, который оформляет открытый сейчас чат и следует за переключением.
- **Темы** — встроенные «Светлая» (светлый фон, тёмные имена), «Тёмная» (чёрный фон, светлые имена) и **bnv** (текущая схема), сохранение всех текущих настроек WorkSpace (оформление, выбранный чат, верхнее меню, отступы, фон, основной цвет) под своим именем, а также экспорт/импорт темы в JSON.
- **Компактная верхняя строка** — одна строка, выровненная вправо: логотип, «Новая сессия», иконки разделов панели (Плагины, Задачи автоматизации, Обзор контекста, …) и «Настройки». Штатный вертикальный список разделов и широкая строка новой сессии скрыты; в свёрнутом рельсе иконки остаются. В «Общих» также настраиваются отступ между строками (−16…16 px), фон бокового меню (цвет и прозрачность) и основной цвет иконок/текста, которые не являются названиями.
- **Своя строка** — в меню «…» у чата или проекта есть **Настроить вид…**: встроенная иконка, эмодзи, своя картинка (уменьшается до 64 px) и цвет подписи, который перекрывает общий только для этой строки.
- **Удаление навсегда** — **Удалить навсегда…** стирает с диска журнал чата (вместе со всеми подсессиями) или проект со всеми чатами внутри. Корзины и отмены нет; папка проекта на диске остаётся.
- **«Проекты»** — штатный заголовок «Рабочие пространства» показывается как «Проекты».
- **Русский и английский интерфейс** — русский, когда DSH на русском, иначе английский.

## Установка

В DeepSeek Harness откройте **Plugins → Add plugin** и вставьте:

```text
@bnviking/dsh-bnv-workspace
```

Та же операция через менеджер плагинов:

```text
plugin_manager action=install_bundle target="@bnviking/dsh-bnv-workspace"
```

Если панель не изменилась, обновите страницу. Настройки — в **Настройки → BNV WorkSpace**; компактный режим включён по умолчанию.

## Скриншоты

Компактная верхняя строка — «Новая сессия», разделы и «Настройки» справа, перед кнопкой сворачивания:

![Компактная верхняя строка: новая сессия, иконки разделов и настройки](https://raw.githubusercontent.com/BNViking/dsh-bnv-workspace/v1.0.2/assets/compact-topbar.png)

## Сеть и файлы

- **Сетевых запросов и телеметрии нет.** Плагин работает полностью на машине.
- Настройки хранятся в `localStorage` профиля браузера: `dsh.bnv-workspace.styles.v2`, `dsh.bnv-workspace.icons.v1`, `dsh.bnv-workspace.item-colors.v1`, `dsh.bnv-workspace.general.v2`.
- Удаление убирает каталоги журналов в `~/.dsh/sessions/<проект>/<сессия>/` и чистит ссылки в `~/.dsh/storages/workspace.json`.
- Удаление **не** трогает папку проекта на диске, вложения, usage-реестры других плагинов и строки поискового индекса; это перечислено в ограничениях.
- Удаление выполняется встроенной командой `/bnv-delete` в открытом чате, поэтому в его журнале остаётся строка команды.

## Совместимость

- DeepSeek Harness **0.3.0-rc.5** (`engines.dsh: ^0.3.0-rc.3`) с Web-клиентом, JSONL-хранилищем сессий, реестром проектов и сервисом команд. Проверено на Windows; другие настольные платформы ожидаются, но не проверялись.
- Node.js **20 или новее** для Host-половины (DSH использует свой рантайм).
- Local Font Access API опционален: если браузер не даёт доступ, используется резервный список шрифтов.
- Плагин опирается на внутренние имена слотов DSH, атрибуты `data-row-key` и несколько CSS-хуков; обновление DSH может сломать оформление до правки селекторов.

## Ограничения

- Чат, который DSH всё ещё удерживает (агент закеширован процессом или чат открыт в другом окне), ставится в очередь на удаление и стирается при следующем запуске DSH.
- Для удаления нужен хотя бы один открытый чат; в нём остаётся строка команды `/bnv-delete …`.
- Вложения, данные сторонних плагинов и поисковый индекс не чистятся; «навсегда» — это журналы сессий и реестр проектов.
- Настройка отдельной строки — только иконка и цвет; шрифт, размер, регистр и толщина общие для области.
- Корзины, отмены и резервных копий нет.
- Локализация — русская и английская; остальные языки получают английский.

## Лицензия

MIT — см. [LICENSE](LICENSE). Оговорки и атрибуция — в [NOTICE](NOTICE).
