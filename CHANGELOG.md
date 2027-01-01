# Changelog

Формат — [Keep a Changelog](https://keepachangelog.com/ru/1.0.0/), версии — [Semantic Versioning](https://semver.org/lang/ru/).

## [1.8.3] — 2027-01-01

### Убрано

- Раздел README **«Catalog permission»** с разрешением [DSH Plugin](https://dsh-plugin.org/) на листинг и показ информации о плагине (английский и китайский абзацы). В каталог dsh-plugin.org не подаёмся.

## [1.8.2] — 2027-01-01

### Совместимость с DSH 0.3.0-rc.5

- Проверена работа с DSH **0.3.0-rc.5**: плагин активен, слоты и host-сервисы на месте; исходники затронутых пакетов DSH не изменились по сравнению с rc.3.
- Живая проверка: размер имён (130 % → 18.2 px), compact topbar, селектор корня сайдбара и скрытие scroll-fade работают.
- Код плагина не менялся. `engines.dsh` остаётся `^0.3.0-rc.3` (принимает rc.5, не принимает 0.4.x).

## [1.8.1] — 2026-12-17

### Совместимость с DSH 0.3.0-rc.3

- Проверены слоты, host-сервисы (`commands`, `sessionPersistence`, `workspaceRegistry`) и CSS-селекторы: плагин загружается и активен, удаление и настройки доступны.
- Исправлен **размер имён**: в DSH 0.3 текст названия обёрнут во внутренний span (`MarqueeText` у чатов, `.title` внутри `projectText` у проектов), который задаёт свой `font-size: 14px`. Стили размера теперь нацелены на внутренний span, поэтому ползунок «Размер» снова работает (проверено: 130 % → 18.2 px у чатов и проектов).
- В `engines.dsh` добавлено `^0.3.0-rc.3`, чтобы DSH явно проверял совместимость версии.

## [1.8.0] — 2026-12-12

### Добавлено

- В «Общих» появился компактный блок **«Темы»**: выпадающий список (встроенные **Светлая** и **Тёмная** + сохранённые темы) и четыре иконки справа — **импорт, экспорт, сохранить, удалить**. Сохранение спрашивает имя; при совпадении предлагает заменить или отменить; удаление текущей темы — с подтверждением.
- Тема хранит **только** общие настройки чатов и проектов (регистр, шрифт, толщина, цвет, размер, интервал, отступ). Стиль выбранного чата, иконки, цвета отдельных строк и общие настройки в тему не попадают.
- Тема также хранит **фон бокового меню** (цвет и прозрачность). «Светлая» ставит светлый фон и тёмный текст, «Тёмная» — чёрный фон и светлый текст, сохраняя остальные текущие настройки шрифта.
- В «Общих» появился **«Основной цвет»** — общий цвет иконок и текста сайдбара, которые не являются названиями чатов/проектов (верхняя строка, «Проекты», поиск/сортировка/создание, время, нижние подписи). Он входит в тему: «Светлая» ставит тёмный основной цвет, «Тёмная» — светлый.
- При первом запуске этой версии текущие настройки шрифта (семейство, размер, регистр, толщина, интервал, отступ) сохраняются в темы **«Светлая»** и **«Тёмная»**; у «Светлой» фон светлый и тёмные имя/основной цвет, у «Тёмной» — чёрный фон и светлые имя/основной цвет. Снимки хранятся в `themes.v1` и переживают перезагрузку.
- **Оформление выбранного чата** (`chatStyle`) тоже сохраняется в теме и в снимках «Светлая»/«Тёмная»: при применении темы выбранный стиль восстанавливается (или очищается, если в теме его нет).
- В теме сохраняются **все параметры из «Общих»**: режим верхнего меню (`topbar`), отступ между строками (`rowGap`), фон сайдбара и прозрачность, основной цвет. При применении темы они восстанавливаются.
- При загрузке этой версии «Светлая» один раз перезаписывается текущими настройками. Обновить снимок позже можно через «Сохранить» с именем **«Светлая»** или **«Тёмная»** — тогда обновится соответствующий встроенный пресет.
- Добавлена встроенная тема **bnv** — снимок текущей схемы без принудительных цветов (стили, выбранный чат, верхнее меню, отступы, фон, основной цвет). Обновить её можно через «Сохранить» с именем **bnv**.
- Экспорт — JSON `{ kind: "bnv-workspace-theme", version: 1, name, chat, project }`; импорт проверяет формат, версию, размер (≤64 КБ) и нормализует поля стиля. Лимит — 30 тем, имя до 40 символов.

## [1.7.3] — 2026-12-12

### Изменено

- Убраны варианты цвета «Акцент» и «Приглушённый». Вместо них — **10 готовых цветов** одним кликом: красный, оранжевый, жёлтый, зелёный, бирюзовый, синий, фиолетовый, розовый, светло-серый, белый.
- Палитра доступна везде, где выбирается цвет: чаты, проекты, выбранный чат, иконка строки в «Настроить вид…», фон бокового меню. «Как в DSH» и свой цвет сохранены.
- Старые сохранённые «Акцент»/«Приглушённый» переносятся в синий/светло-серый.

## [1.7.2] — 2026-12-09

### Исправлено

- Кривые эмодзи в наборе: HTML-сущности (`&zwj;`, `&hearts;`, `&diams;`, `&harr;`, `&copy;`, `&reg;`, `&trade;` и др.) не декодировались и попадали в данные как текст. Все 1639 значков пересобраны с корректными ZWJ-последовательностями.

## [1.7.1] — 2026-12-09

### Изменено

- Набор эмодзи расширен до полной таблицы snipp.ru: **1639 значков**, сгруппированных по 11 разделам (Смайлики, Эмоции, Люди, Животные, Природа, Еда и напитки, Места и путешествия, Мероприятия и праздники, Объекты и вещи, Символы, Флаги). Названия разделов локализованы (ru/en).

## [1.7.0] — 2026-12-09

### Добавлено

- В «Настроить вид…» — выбор **эмодзи** для иконки строки (40 значков), работает для чатов и проектов.

### Исправлено

- Цвет ведущей иконки чата теперь действительно следует за цветом названия: перекрыт цвет штатной метки расписания (`[data-session-schedule-mark]`) и собственных иконок.

## [1.6.0] — 2026-12-09

### Добавлено

- Иконка слева от названия чата/проекта теперь окрашивается **тем же цветом, что и текст**: работает для общих настроек чатов/проектов, для «Оформления выбранного чата» и для цвета отдельной строки из «Настроить вид…».

## [1.5.6] — 2026-12-09

### Изменено

- Отрицательный «Отступ между строками» больше не наезжает строками друг на друга: вместо отрицательного внешнего отступа уменьшается высота строки чата (не ниже 18 px), и выделение/наведение сжимается вместе с ней. Положительные значения работают как раньше.

## [1.5.5] — 2026-12-09

### Исправлено

- Смена фона и прозрачность снова работают: в 1.5.4 красилась колонка по селектору, который в живом DOM не срабатывал, а корень сайдбара оставался прозрачным — поэтому цвет «пропадал». Вернул покраску корня сайдбара; верхняя полоса окна при этом не меняется.

## [1.5.4] — 2026-12-09

### Изменено

- Числовые параметры теперь **ползунки**: прозрачность фона 0–100 % (100 — полностью прозрачный), отступ между строками −16…16 px, размер текста 60–130 %, отступ чатов 0–20 px.

### Исправлено

- Фон сайдбара красит колонку, а корень сайдбара прозрачный: прозрачность фона теперь видна, верхняя полоса окна не меняется. Старое значение прозрачности переносится автоматически.

## [1.5.3] — 2026-12-09

### Исправлено

- Убран затемняющий градиент внизу списка сайдбара (последняя строка больше не затемняется); скрыт штатный `scrollFade`.

## [1.5.2] — 2026-12-09

### Исправлено

- Фон бокового меню больше не перекрашивает верхнюю полосу окна: цвет задаётся фону самого сайдбара (селектор по `[data-sidebar-scrollport]`), а не общему токену темы, который использует и рамка окна.

## [1.5.1] — 2026-12-09

### Исправлено

- **Фон бокового меню и прозрачность теперь работают.** Токен `--dsw-specific-sidebar-fill` задаётся темой на `body`, а переопределялся на `html`, поэтому сайдбар не менялся. Теперь правило задаётся на `body` (и на `body[data-ds-dark-theme]`) с `!important`.
- **Отступ между строками можно уменьшать:** значения −2, 0, 1, 2, 4, 6, 8 px (по умолчанию 2).

## [1.5.0] — 2026-12-09

### Добавлено

- В «Общих» — **фон бокового меню**: свой цвет и прозрачность (100/80/60/40/20/0 %). Меняется токен `--dsw-specific-sidebar-fill`, поэтому перекрашивается вся колонка сайдбара (и полоса заголовка на Windows); «Как в DSH» возвращает исходный вид.

## [1.4.2] — 2026-12-09

### Исправлено

- **«Оформление выбранного чата»** теперь применяется к тому чату, который открыт в данный момент, и следует за переключением: выбрали другой чат — стиль применился к нему, прежний вернулся к общим настройкам. Раньше стиль запоминался за конкретным id.
- Убрана надпись «Чат: …» из подраздела.
- Настройки BNV WorkSpace открываются на вкладке **«Общие»** по умолчанию.

### Изменено

- Стиль выбранного чата хранится одним значением (`dsh.bnv-workspace.selected-chat-style.v1`); одиночный стиль из 1.4.0 переносится автоматически.

## [1.4.1] — 2026-12-09

### Исправлено

- **Отступ между строками** теперь применяется ко всем строкам, включая первую строку каждой группы проекта. Раньше правило исключало `:first-child`, а строки живут в разных контейнерах групп, поэтому у многих строк отступ не менялся.

## [1.4.0] — 2026-12-09

### Добавлено

- Во вкладке «Чаты» — подраздел **«Оформление выбранного чата»**: все параметры названия (регистр, шрифт, толщина, цвет, размер, интервал) для чата, который открыт сейчас. Настройка хранится по id чата, применяется к его названию и переопределяет общие настройки чатов; кнопка «Как у всех чатов» возвращает наследование.

## [1.3.1] — 2026-12-09

### Исправлено

- Удаление удерживаемого чата больше не откладывается: плагин пробует реальное удаление журнала даже при живом writer. На этой системе ОС разрешает удалить/переименовать открытый лог (проверено на реальном чате), поэтому чат стирается сразу.
- Очередь на следующий запуск остаётся только страховкой на случай, если ОС действительно заблокирует файл.

## [1.3.0] — 2026-12-09

### Добавлено

- **Очередь удаления.** Если журнал чата (или проекта) удерживается DSH — например, агент ранее открытого чата остаётся в памяти процесса, — удаление не падает с ошибкой, а ставится в очередь. При следующем запуске DSH плагин стирает поставленные в очередь чаты и проекты, когда писателей уже нет.

### Исправлено

- Удаление ранее открытого чата больше не блокируется кешем агентов DSH: пользователь подтверждает удаление, перезапускает DSH, и чат исчезает.

## [1.2.0] — 2026-12-09

### Добавлено

- В «Общих» настройках — **«Отступ между строками»**: 0, 2, 4, 6 или 8 px (по умолчанию 2 px, как в DSH). Применяется к строкам чатов, проектов и скрытым строкам списка.

### Исправлено

- Во вкладке «Чаты» вместо названия параметра показывался `group.indent`: при отсутствии ключа в активном словаре теперь используется локальный запасной словарь.
- Удаление сразу после переключения чата больше не ругается «чат открыт»: Host до 1,8 с ждёт, пока прежний вид отпустит запись журнала.

## [1.1.0] — 2026-12-09

### Добавлено

- Настройка **«Отступ»** во вкладке «Чаты»: 0, 4, 8, 12 или 16 px. По умолчанию — 8 px; отступ сдвигает строки чатов вправо, не меняя ширину и фон строки.

## [1.0.4] — 2026-12-08

### Исправлено

- Удаление больше не считает «открытым» любой чат, который DSH держит в памяти: проверка переведена на владение записью журнала (`sessionPersistence.open(id, 'write')`). Чат, который не пишется и не открыт в другом окне, теперь удаляется.
- Если журнал действительно удерживается DSH, сообщение объясняет причину (другое окно или фоновая работа) и предлагает закрыть чат или перезапустить DSH.

## [1.0.3] — 2026-12-06

### Изменено

- Имя плагина в списке плагинов — **BNV WorkSpace** (локализованный `meta.title` в `locale/en.json` и `locale/ru.json`).
- Иконка плагина заменена на фирменную (WebP, 1700×1700, 158 КиБ); экспорт `./icon` и `files` указывают на `icon.webp`.

## [1.0.2] — 2026-12-06

### Исправлено

- Скриншот компактной верхней строки заменён на актуальный: логотип, «Новая сессия», иконки разделов и «Настройки». URL изображения привязан к тегу `v1.0.2`.

### Изменено

- Версия пакета — `1.0.2`; функциональность не менялась.

## [1.0.1] — 2026-12-06

### Исправлено

- Скриншот в README теперь использует абсолютный URL, привязанный к тегу: изображение отображается и на GitHub, и на npm (npm не разрешает относительные пути в README).

### Изменено

- Версия пакета — `1.0.1`; функциональность не менялась.

## [1.0.0] — 2026-12-06

### Добавлено

- Двуязычная документация: `README.md` (английский блок первым, русский ниже) и `docs/DETAIL.md` с техническими деталями.
- `CHANGELOG.md` и `NOTICE` (атрибуция и оговорки отдельно от `LICENSE`).
- CI на GitHub Actions: Ubuntu и Windows, Node.js 20 и 22; проверка синтаксиса, тесты и сверка версии с журналом.
- Скриншот компактной верхней строки в `assets/` и его вставка в README.
- Топики GitHub, релиз `v1.0.0`, публикация в npm с проверкой реестра.

### Изменено

- Версия пакета — `1.0.0`: первый стабильный публичный релиз.
- `package.json`: `homepage` указывает на npm-страницу, добавлены `private: false`, `engines.node >= 20`, ключевые слова `dsh-plugin`/`deepseek-harness`, в `files` включены `docs/`, `assets/`, `NOTICE`, `LICENSE`.
- README переписан под требования каталогов: что даёт, установка одной строкой и через UI, сеть и файлы, совместимость, ограничения, лицензия, разрешение на листинг.

### Исправлено

- Никаких изменений кода в этой версии; функциональность соответствует 0.4.0.

## [0.4.0] — 2026-12-06

### Добавлено

- Страница настроек **BNV WorkSpace** с вкладками «Общие», «Проекты», «Чаты»: регистр, шрифт (включая любое установленное семейство), толщина, цвет и свой цвет, размер 60–130 %, интервал, сброс с подтверждением.
- Компактная верхняя строка: «Новая сессия», иконки разделов и «Настройки» в одной строке, выровненной вправо; переименование «Рабочие пространства» → «Проекты».
- «Настроить вид…» для отдельной строки: встроенная иконка, загрузка картинки, персональный цвет.
- Безвозвратное удаление чата и проекта (с подсессиями) через Host-команду; отказ для открытых чатов; локализованные сообщения.
- Локализация ru/en.

### Исправлено

- Пустая вкладка «Общие» из-за отсутствующего стиля.
- Невидимые выбранные чипы и иконки на светлой теме.
- Пустой ряд иконок разделов: ярлыки панелей — thunk, теперь вызываются.
- Отсутствующая кнопка новой сессии в компакте: single-слот бренда выигрывается приоритетом.
- Ошибка `cannot get property "remote.commands" without inject` — добавлены зависимости клиента.
- Смещённые кнопки компакта — выравнивание измерением и `translateX`.
- Оставшаяся кнопка аккаунта в подвале — перехват `settings.launcher` и шестерёнка в строке.

---

### English summary

- **1.8.3** — removed the README “Catalog permission” section granting dsh-plugin.org permission to list the repository and display its plugin information; no submission to that catalogue.
- **1.8.2** — verified on DSH 0.3.0-rc.5: plugin active, slots and host services present, no source changes in the affected DSH packages versus rc.3; live checks for name size, compact topbar, sidebar root selector, and scroll-fade pass; plugin code unchanged; `engines.dsh` stays `^0.3.0-rc.3`.
- **1.8.1** — DSH 0.3.0-rc.3 compatibility: slot/host-service/CSS checks passed; name font size now targets the inner title span introduced with MarqueeText (`130%` → `18.2px` for chats and projects); `engines.dsh` is `^0.3.0-rc.3`.
- **1.8.0** — added a compact **Themes** block in General: a dropdown (built-in Light/Dark/bnv plus saved themes) with import, export, save, and delete icon buttons; saving asks for a name and offers Replace/Cancel when it already exists; deleting the current theme asks for confirmation. A theme contains every Workspace setting: shared chat/project styles, the **selected-chat style**, topbar mode, row spacing, the sidebar background, and the **main color** for sidebar text/icons that are not chat/project names. On first run the current styles and General fields are snapshotted into Light (light background, dark names/main), Dark (black background, light names/main), and **bnv** (exact current scheme), and persist; `presetsVersion: 5` creates bnv and refreshes Light once. Saving with the name Light/Светлая, Dark/Тёмная, or bnv refreshes that built-in preset. Per-row icons and colors are excluded. Export is `{ kind: "bnv-workspace-theme", version: 1, name, chat, project, chatStyle, topbar, rowGap, sidebarColor, sidebarTransparency, mainColor }`; import validates format/version/size (≤64 KiB) and normalizes style fields. Limit: 30 themes, names up to 40 characters.
- **1.7.3** — replaced the “Accent”/“Muted” color choices with **10 one-click preset swatches** (red, orange, yellow, green, teal, blue, violet, pink, light gray, white), available in every color setting; “DSH default” and the custom color input remain. Legacy accent/muted values migrate to blue/light gray.
- **1.7.2** — fixed malformed emoji: HTML entities (`&zwj;`, `&hearts;`, `&diams;`, `&harr;`, `&copy;`, `&reg;`, `&trade;`, …) were kept literally; all 1639 icons are rebuilt with proper ZWJ sequences.
- **1.7.1** — the emoji picker now contains all **1639 emoji** from the snipp.ru table, grouped into 11 localized sections (Smileys, Emotions, People, Animals, Nature, Food & drink, Travel & places, Activities & events, Objects, Symbols, Flags).
- **1.7.0** — added an **emoji** icon picker (40 emoji) for chats and projects in “Customize view…”, and fixed the chat leading icon color: the shipped schedule mark and the plugin’s own icons now follow the title color.
- **1.6.0** — the leading icon of a chat/project now uses the same color as its title, for the shared chat/project style, the selected-chat style, and the per-row color.
- **1.5.6** — negative row spacing no longer overlaps rows: the chat row height shrinks (down to 18 px) instead of using a negative outer margin, so the selected/hover highlight shrinks with it; positive values keep the previous behavior.
- **1.5.5** — restored the sidebar background and transparency: 1.5.4 painted the column with a selector that did not match the live DOM while making the root transparent, so no color appeared. The root is painted again; the window title row stays untouched.
- **1.5.4** — numeric settings are sliders: background transparency 0–100 % (100 = fully transparent), row spacing −16…16 px, text size 60–130 %, chat indent 0–20 px. The sidebar color paints the column while the root stays transparent, so transparency is visible and the window title row keeps its theme; the old opacity value is migrated.
- **1.5.3** — removed the dark bottom fade over the last sidebar rows (the shipped scroll fade is hidden).
- **1.5.2** — the sidebar background no longer tints the window title row: the color is painted on the sidebar root itself (selected via `[data-sidebar-scrollport]`) instead of the shared theme token used by the window frame.
- **1.5.1** — the sidebar background and opacity now actually apply: the theme defines `--dsw-specific-sidebar-fill` on `body`, so the override moved there (including the dark-theme selector) with `!important`. Row spacing now supports smaller values: −2/0/1/2/4/6/8 px.
- **1.5.0** — added a **sidebar background** color and opacity (100/80/60/40/20/0 %) in General; it overrides `--dsw-specific-sidebar-fill`, so the whole sidebar column (and the Windows titlebar strip) follows, and “DSH default” restores the theme.
- **1.4.2** — the selected chat appearance now follows whichever chat is open (switching moves the style to the new chat, the previous one returns to shared settings); removed the “Chat: …” label; Settings opens on General by default. A single per-chat style from 1.4.0 is migrated.
- **1.4.1** — row spacing now applies to every row, including the first row of each project group; the previous `:first-child` rule skipped rows living in different group containers, so the setting often had no visible effect.
- **1.4.0** — added **Selected chat appearance** to the Chats tab: all title parameters (case, font, weight, color, size, letter spacing) for the currently open chat, stored per chat and overriding the shared chat style; “Use shared chat style” resets it.
- **1.3.1** — a log held by a cached DSH agent is now deleted immediately: the plugin attempts the real removal despite the writer (verified that the OS allows removing the open log), with the next-start queue kept only as a fallback for a genuine file lock.
- **1.3.0** — a chat or project whose log is still held by DSH is now queued for deletion and erased on the next DSH start, so recently opened chats can be deleted despite the process keeping their agents cached; no public DSH API closes a cached agent.
- **1.2.0** — added **Row spacing** to General (0/2/4/6/8 px, default 2), fixed the raw `group.indent` label with a local fallback, and made deletion retry the log write ownership for up to 1.8 s after switching chats.
- **1.1.0** — added the **Indent** setting to the Chats tab (0/4/8/12/16 px, default 8 px), shifting chat rows to the right without changing row width or background.
- **1.0.4** — permanent deletion now checks the session log's write ownership instead of the in-memory session store, so a retained or background-loaded chat no longer blocks deletion; a genuinely held log reports the real reason and suggests closing the window or restarting DSH.
- **1.0.3** — the plugin list now shows **BNV WorkSpace** (`meta.title` in both locales) and the new Viking icon (`icon.webp`, 1700×1700, 158 KiB); no functional changes.
- **1.0.2** — replaced the compact top bar screenshot with the current one (logo, New session, panel sections, Settings); the image URL is pinned to `v1.0.2`. No functional changes.
- **1.0.1** — the README screenshot now uses an absolute tag-pinned URL, so it renders on npmjs.com as well as on GitHub; no functional changes.
- **1.0.0** — first stable public release: bilingual README and `docs/DETAIL.md`, CHANGELOG, NOTICE, GitHub Actions CI on Ubuntu/Windows with Node 20/22, package metadata for npm, GitHub topics, release `v1.0.0`, screenshot in `assets/`. No functional code changes since 0.4.0.
- **0.4.0** — settings page with shared name styling and installed-font selection, compact right-aligned top bar, per-row icon and color, permanent chat/project deletion via a Host command, Russian/English localization, and fixes for the settings crash, invisible selected controls, empty panel icons, the missing compact New session button, the `remote.commands` inject error, and the leftover account launcher.
