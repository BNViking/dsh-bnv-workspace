/**
 * Browser half: per-row icons, permanent deletion, and one Settings section
 * with the shared label styling for every chat and every project. All visible
 * text comes from this package's `bnv-workspace` locale namespace: Russian
 * when the active locale is Russian, English for every other language (the
 * locale service falls back through the active language chain to English).
 */
window.__ModuleLoader__.load({
  id: '@bnviking/dsh-bnv-workspace',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const STYLE_KEY = 'dsh.bnv-workspace.styles.v2'
    const ICON_KEY = 'dsh.bnv-workspace.icons.v1'
    const COLOR_KEY = 'dsh.bnv-workspace.item-colors.v1'
    const SELECTED_STYLE_KEY = 'dsh.bnv-workspace.selected-chat-style.v1'
    const TOPBAR_KEY = 'dsh.bnv-workspace.general.v2'
    const DEFAULTS = Object.freeze({
      case: 'none', font: 'none', weight: 'none', color: 'none', colorCustom: '#c7c9d1', size: '100', tracking: 'none', indent: '8',
    })
    const THEMES_KEY = 'dsh.bnv-workspace.themes.v1'
    const STYLE_FIELDS = ['case', 'font', 'weight', 'color', 'colorCustom', 'size', 'tracking', 'indent']
    const BUILTIN_THEMES = [
      {
        id: 'builtin-light', name: { en: 'Light', ru: 'Светлая' }, textColor: '#1f2937',
        sidebarColor: '#f5f5f5', sidebarTransparency: '0', mainColor: '#1f2937',
        chatStyle: null, topbar: 'compact', rowGap: '2',
      },
      {
        id: 'builtin-dark', name: { en: 'Dark', ru: 'Тёмная' }, textColor: '#e5e7eb',
        sidebarColor: '#000000', sidebarTransparency: '0', mainColor: '#e5e7eb',
        chatStyle: null, topbar: 'compact', rowGap: '2',
      },
      {
        id: 'builtin-bnv', name: { en: 'bnv', ru: 'bnv' }, textColor: '#e5e7eb',
        sidebarColor: '', sidebarTransparency: '0', mainColor: '',
        chatStyle: null, topbar: 'compact', rowGap: '2',
      },
    ].map(theme => ({
      ...theme,
      chat: { ...DEFAULTS, color: theme.textColor, colorCustom: theme.textColor },
      project: { ...DEFAULTS, color: theme.textColor, colorCustom: theme.textColor },
    }))
    const SIZE_OPTIONS = [60, 70, 80, 90, 100, 110, 120, 130].map(value => [String(value), `${value}%`])
    const FAMILY_PREFIX = 'family:'
    const FONT_FALLBACK = [
      'Arial', 'Times New Roman', 'Georgia', 'Verdana', 'Tahoma', 'Trebuchet MS',
      'Segoe UI', 'Calibri', 'Courier New', 'Helvetica', 'Garamond', 'Palatino Linotype',
    ]
    const GROUPS = [
      { key: 'case', label: 'group.case', options: [['none', 'opt.case.default'], ['upper', 'opt.case.upper'], ['lower', 'opt.case.lower'], ['capitalize', 'opt.case.capitalize']] },
      { key: 'font', label: 'group.font', options: [['none', 'opt.font.default'], ['mono', 'opt.font.mono'], ['serif', 'opt.font.serif']] },
      { key: 'weight', label: 'group.weight', options: [['none', 'opt.weight.default'], ['medium', 'opt.weight.medium'], ['bold', 'opt.weight.bold']] },
      { key: 'color', label: 'group.color', options: [['none', 'opt.color.default']] },
      { key: 'size', label: 'group.size', options: SIZE_OPTIONS, literal: true },
      { key: 'tracking', label: 'group.tracking', options: [['none', 'opt.tracking.default'], ['narrow', 'opt.tracking.narrow'], ['wide', 'opt.tracking.wide']] },
      { key: 'indent', label: 'group.indent', options: [['0', '0'], ['4', '4 px'], ['8', '8 px'], ['12', '12 px'], ['16', '16 px']], literal: true },
    ]
    const PALETTE = [
      '#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#38d9a9',
      '#4dabf7', '#9775fa', '#f783ac', '#ced4da', '#ffffff',
    ]
    const TABS = [
      { key: 'general', label: 'settings.tab.general', icon: 'M12 9a3 3 0 100 6 3 3 0 000-6zM19.4 15a1.7 1.7 0 00.3 1.9l.1.1a2 2 0 01-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 01-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.9.3l-.1.1a2 2 0 01-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.9 1.7 1.7 0 00-1.5-1H3a2 2 0 010-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.9l-.1-.1a2 2 0 012.8-2.8l.1.1a1.7 1.7 0 001.9.3H9a1.7 1.7 0 001-1.5V3a2 2 0 014 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.9-.3l.1-.1a2 2 0 012.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.9V9a1.7 1.7 0 001.5 1H21a2 2 0 010 4h-.1a1.7 1.7 0 00-1.5 1z' },
      { key: 'project', label: 'settings.tab.projects', icon: 'M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z' },
      { key: 'chat', label: 'settings.tab.chats', icon: 'M21 12a8 8 0 01-11.6 7.1L4 21l1.9-5.4A8 8 0 1121 12z' },
    ]
    const EN = {
      'settings.label': 'WorkSpace',
      'settings.title': 'BNV WorkSpace',
      'settings.tab.projects': 'Projects',
      'settings.tab.chats': 'Chats',
      'settings.tab.general': 'General',
      'settings.chat.section': 'Appearance of the selected chat',
      'settings.chat.hint': 'Applies to whichever chat is open.',
      'settings.chat.reset': 'Use shared chat style',
      'settings.reset.projects': 'Reset project display settings',
      'settings.reset.chats': 'Reset chat display settings',
      'settings.err.storage': 'Could not save the settings in the browser.',
      'general.topbar.label': 'Top menu',
      'general.themes.label': 'Themes',
      'general.themes.placeholder': 'Theme name',
      'general.themes.save': 'Save current',
      'general.themes.saved': 'Theme saved',
      'general.themes.nameRequired': 'Enter a theme name',
      'general.themes.import': 'Import theme',
      'general.themes.export': 'Export',
      'general.themes.currentName': 'Current theme',
      'general.themes.imported': 'Theme imported',
      'general.themes.importedName': 'Imported theme',
      'general.themes.custom': 'Current settings',
      'general.themes.builtinGroup': 'Built-in',
      'general.themes.savedGroup': 'Saved',
      'general.themes.deleteCurrent': 'Delete current theme',
      'general.themes.deleted': 'Theme deleted',
      'general.themes.cancel': 'Cancel',
      'general.themes.replace': 'Replace',
      'general.themes.replaceQuestion': 'A theme named "{name}" already exists. Replace it?',
      'general.themes.deleteQuestion': 'Delete theme "{name}"?',
      'general.themes.err.parse': 'Could not read the file',
      'general.themes.err.kind': 'This is not a BNV WorkSpace theme',
      'general.themes.err.version': 'Unsupported theme version',
      'general.themes.err.shape': 'Invalid theme structure',
      'general.themes.err.size': 'File is too large',
      'general.themes.err.limit': 'Theme limit reached',
      'general.topbar.default': 'Default',
      'general.topbar.compact': 'Compact',
      'general.topbar.hint': 'Compact puts New session and the panel section icons in one row next to the logo; Projects follows below.',
      'general.newSession': 'New session',
      'general.settings': 'Settings',
      'general.rowgap.label': 'Row spacing',
      'general.rowgap.none': 'None',
      'general.sidebar.label': 'Sidebar background',
      'general.sidebar.default': 'DSH default',
      'general.sidebar.opacity': 'Background opacity',
      'general.maincolor.label': 'Main color',
      'workspace.renamed': 'Projects',
      'reset.title.projects': 'Reset project display settings?',
      'reset.title.chats': 'Reset chat display settings?',
      'reset.cancel': 'Cancel',
      'reset.confirm': 'Reset',
      'group.case': 'Case',
      'group.font': 'Font',
      'group.weight': 'Weight',
      'group.color': 'Color',
      'group.size': 'Size',
      'group.tracking': 'Letter spacing',
      'group.indent': 'Indent',
      'opt.case.default': 'Default',
      'opt.case.upper': 'UPPERCASE',
      'opt.case.lower': 'lowercase',
      'opt.case.capitalize': 'Capitalize',
      'opt.font.default': 'DSH default',
      'opt.font.mono': 'Monospace',
      'opt.font.serif': 'Serif',
      'opt.weight.default': 'Default',
      'opt.weight.medium': 'Medium',
      'opt.weight.bold': 'Bold',
      'opt.color.default': 'DSH default',
      'opt.color.custom': 'Custom color',
      'opt.tracking.default': 'Default',
      'opt.tracking.narrow': 'Narrow',
      'opt.tracking.wide': 'Wide',
      'menu.customize': 'Customize view…',
      'menu.delete': 'Delete permanently…',
      'icon.title': 'Customize view',
      'icon.aria': 'Customize view',
      'icon.chatTarget': 'Chat “{name}”',
      'icon.projectTarget': 'Project “{name}”',
      'icon.label': 'Icon',
      'icon.emoji': 'Emoji',
      'icon.upload': 'Upload…',
      'icon.remove': 'No icon',
      'icon.done': 'Done',
      'icon.untitled': 'Untitled',
      'icon.err.storage': 'Could not save the icon: browser storage is full.',
      'icon.err.notImage': 'Choose an image file.',
      'icon.err.read': 'Could not read the image.',
      'icon.color.label': 'Color',
      'icon.color.clear': 'No color',
      'delete.chat.title': 'Delete chat permanently?',
      'delete.project.title': 'Delete project permanently?',
      'delete.chat.body': 'Chat “{name}” and its entire history will be erased from disk. This cannot be undone.',
      'delete.project.body': 'Project “{name}” and every chat inside{count} will be erased from disk. The project folder stays. This cannot be undone.',
      'delete.count.one': ' ({n} chat)',
      'delete.count.few': ' ({n} chats)',
      'delete.count.many': ' ({n} chats)',
      'delete.cancel': 'Cancel',
      'delete.confirm': 'Delete permanently',
      'delete.busy': 'Deleting…',
      'delete.aria': 'Permanent deletion',
      'delete.offline': 'The DSH connection is unavailable.',
      'delete.notActive': 'The plugin is not active.',
      'delete.needOpenChat': 'Open any chat first and try the deletion again.',
      'delete.openChat': 'This chat is open right now. Switch to another chat and try again.',
      'delete.openProject': 'A chat from this project is open. Switch to a chat from another project and try again.',
      'delete.failed': 'The deletion could not be completed.',
    }
    const RU = {
      'settings.label': 'WorkSpace',
      'settings.title': 'BNV WorkSpace',
      'settings.tab.projects': 'Проекты',
      'settings.tab.chats': 'Чаты',
      'settings.tab.general': 'Общие',
      'settings.chat.section': 'Оформление выбранного чата',
      'settings.chat.hint': 'Применяется к открытому сейчас чату.',
      'settings.chat.reset': 'Как у всех чатов',
      'settings.reset.projects': 'Сбросить настройки отображения проектов',
      'settings.reset.chats': 'Сбросить настройки отображения чатов',
      'settings.err.storage': 'Не удалось сохранить настройки в браузере.',
      'general.topbar.label': 'Верхнее меню',
      'general.themes.label': 'Темы',
      'general.themes.placeholder': 'Название темы',
      'general.themes.save': 'Сохранить текущую',
      'general.themes.saved': 'Тема сохранена',
      'general.themes.nameRequired': 'Введите название темы',
      'general.themes.import': 'Импорт темы',
      'general.themes.export': 'Экспорт',
      'general.themes.currentName': 'Текущая тема',
      'general.themes.imported': 'Тема импортирована',
      'general.themes.importedName': 'Импортированная тема',
      'general.themes.custom': 'Текущие настройки',
      'general.themes.builtinGroup': 'Встроенные',
      'general.themes.savedGroup': 'Сохранённые',
      'general.themes.deleteCurrent': 'Удалить текущую тему',
      'general.themes.deleted': 'Тема удалена',
      'general.themes.cancel': 'Отмена',
      'general.themes.replace': 'Заменить',
      'general.themes.replaceQuestion': 'Тема с именем «{name}» уже есть. Заменить?',
      'general.themes.deleteQuestion': 'Удалить тему «{name}»?',
      'general.themes.err.parse': 'Не удалось прочитать файл',
      'general.themes.err.kind': 'Это не тема BNV WorkSpace',
      'general.themes.err.version': 'Неподдерживаемая версия темы',
      'general.themes.err.shape': 'Некорректная структура темы',
      'general.themes.err.size': 'Файл слишком большой',
      'general.themes.err.limit': 'Достигнут лимит тем',
      'general.topbar.default': 'Обычное',
      'general.topbar.compact': 'Компактное',
      'general.topbar.hint': 'Компактное: «Новая сессия» и иконки разделов панели стоят одной строкой рядом с логотипом, ниже идут проекты.',
      'general.newSession': 'Новая сессия',
      'general.settings': 'Настройки',
      'general.rowgap.label': 'Отступ между строками',
      'general.rowgap.none': 'Нет',
      'general.sidebar.label': 'Фон бокового меню',
      'general.sidebar.default': 'Как в DSH',
      'general.sidebar.opacity': 'Прозрачность фона',
      'general.maincolor.label': 'Основной цвет',
      'workspace.renamed': 'Проекты',
      'reset.title.projects': 'Сбросить настройки отображения проектов?',
      'reset.title.chats': 'Сбросить настройки отображения чатов?',
      'reset.cancel': 'Отмена',
      'reset.confirm': 'Сбросить',
      'group.case': 'Регистр',
      'group.font': 'Шрифт',
      'group.weight': 'Толщина',
      'group.color': 'Цвет',
      'group.size': 'Размер',
      'group.tracking': 'Интервал',
      'group.indent': 'Отступ',
      'opt.case.default': 'Обычный',
      'opt.case.upper': 'ВЕРХНИЙ',
      'opt.case.lower': 'нижний',
      'opt.case.capitalize': 'С Заглавных',
      'opt.font.default': 'Как в DSH',
      'opt.font.mono': 'Моноширинный',
      'opt.font.serif': 'С засечками',
      'opt.weight.default': 'Обычная',
      'opt.weight.medium': 'Средняя',
      'opt.weight.bold': 'Жирная',
      'opt.color.default': 'Как в DSH',
      'opt.color.custom': 'Свой цвет',
      'opt.tracking.default': 'Обычный',
      'opt.tracking.narrow': 'Узкий',
      'opt.tracking.wide': 'Широкий',
      'menu.customize': 'Настроить вид…',
      'menu.delete': 'Удалить навсегда…',
      'icon.title': 'Настроить вид',
      'icon.aria': 'Настроить вид',
      'icon.chatTarget': 'Чат «{name}»',
      'icon.projectTarget': 'Проект «{name}»',
      'icon.label': 'Иконка',
      'icon.emoji': 'Эмодзи',
      'icon.upload': 'Загрузить…',
      'icon.remove': 'Без иконки',
      'icon.done': 'Готово',
      'icon.untitled': 'Без названия',
      'icon.err.storage': 'Не удалось сохранить иконку: хранилище браузера переполнено.',
      'icon.err.notImage': 'Выберите файл изображения.',
      'icon.err.read': 'Не удалось прочитать изображение.',
      'icon.color.label': 'Цвет',
      'icon.color.clear': 'Без цвета',
      'delete.chat.title': 'Удалить чат навсегда?',
      'delete.project.title': 'Удалить проект навсегда?',
      'delete.chat.body': 'Чат «{name}» и вся его история будут стёрты с диска. Восстановить нельзя.',
      'delete.project.body': 'Проект «{name}» и все чаты внутри{count} будут стёрты с диска. Папка проекта останется. Восстановить нельзя.',
      'delete.count.one': ' ({n} чат)',
      'delete.count.few': ' ({n} чата)',
      'delete.count.many': ' ({n} чатов)',
      'delete.cancel': 'Отмена',
      'delete.confirm': 'Удалить навсегда',
      'delete.busy': 'Удаляю…',
      'delete.aria': 'Удаление навсегда',
      'delete.offline': 'Соединение с DSH недоступно.',
      'delete.notActive': 'Плагин не активирован.',
      'delete.needOpenChat': 'Откройте любой чат и повторите удаление.',
      'delete.openChat': 'Этот чат сейчас открыт. Переключитесь на другой чат и повторите.',
      'delete.openProject': 'В этом проекте открыт чат. Переключитесь на чат другого проекта и повторите.',
      'delete.failed': 'Не удалось выполнить удаление.',
    }
    const BUILTIN = [
      { id: 'star', title: { en: 'Star', ru: 'Звезда' }, d: 'M12 3.5l2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8-5.4 2.8 1-6L3.3 9.9l6-.9z' },
      { id: 'bug', title: { en: 'Bug', ru: 'Баг' }, d: 'M12 6a5 5 0 015 5v4a5 5 0 01-10 0v-4a5 5 0 015-5zM9 4.5h6M12 3v3M6 9h2M16 9h2M7 13H5M19 13h-2M8 21h8' },
      { id: 'book', title: { en: 'Book', ru: 'Книга' }, d: 'M4 4.5h9a3 3 0 013 3V20H7a3 3 0 01-3-3zM4 17a3 3 0 013-3h9' },
      { id: 'rocket', title: { en: 'Rocket', ru: 'Ракета' }, d: 'M12 3c3 2 5 5 5 9l-3 3H10l-3-3c0-4 2-7 5-9zM9 15l-2 5 4-2M15 15l2 5-4-2M12 8.5v3' },
      { id: 'heart', title: { en: 'Heart', ru: 'Сердце' }, d: 'M12 20s-7-4.4-7-9.3A4.2 4.2 0 0112 8a4.2 4.2 0 017 2.7C19 15.6 12 20 12 20z' },
      { id: 'bolt', title: { en: 'Bolt', ru: 'Молния' }, d: 'M13 2L4 14h6l-1 8 9-12h-6z' },
      { id: 'flag', title: { en: 'Flag', ru: 'Флаг' }, d: 'M6 21V4M6 4h10l-2 4 2 4H6' },
      { id: 'bulb', title: { en: 'Idea', ru: 'Идея' }, d: 'M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9V16h7v-2.1A6 6 0 0012 3z' },
    ]
    const EMOJI_SECTIONS = [
      { en: "Smileys", ru: "Смайлики", items: ["😀", "😃", "😄", "😁", "😆", "😅", "🤣", "😂", "🙂", "🙃", "😉", "😊", "😇", "🥰", "😍", "🤩", "😘", "😗", "☺", "😚", "😙", "😋", "😛", "😜", "🤪", "😝", "🤑", "🤗", "🤭", "🤫", "🤔", "🤐", "🤨", "😐", "😑", "😶", "😏", "😒", "🙄", "😬", "🤥", "😌", "😔", "😪", "🤤", "😴", "😷", "🤒", "🤕", "🤢", "🤮", "🤧", "🥵", "🥶", "🥴", "😵", "🤯", "🤠", "🥳", "😎", "🤓", "🧐", "😕", "😟", "🙁", "☹", "😮", "😯", "😲", "😳", "🥺", "😦", "😧", "😨", "😰", "😥", "😢", "😭", "😱", "😖", "😣", "😞", "😓", "😩", "😫", "😤", "😡", "😠", "🤬", "😈", "👿", "💀", "☠", "💩", "🤡", "👹", "👺", "👻", "👽", "👾", "🤖", "😺", "😸", "😹", "😻", "😼", "😽", "🙀", "😿", "😾", "🙈", "🙉", "🙊"] },
      { en: "Emotions", ru: "Эмоции", items: ["💋", "💌", "💘", "💝", "💖", "💗", "💓", "💞", "💕", "💟", "❣", "💔", "❤", "🧡", "💛", "💚", "💙", "💜", "🖤", "💯", "💢", "💥", "💫", "💦", "💨", "🕳", "💣", "💬", "👁️‍🗨️", "🗨", "🗯", "💭", "💤"] },
      { en: "People", ru: "Люди", items: ["👋", "🤚", "🖐", "✋", "🖖", "👌", "✌", "🤞", "🤟", "🤘", "🤙", "👈", "👉", "👆", "🖕", "👇", "☝", "👍", "👎", "✊", "👊", "🤛", "🤜", "👏", "🙌", "👐", "🤲", "🤝", "🙏", "✍", "💅", "🤳", "💪", "🦵", "🦶", "👂", "👃", "🧠", "🦷", "🦴", "👀", "👁", "👅", "👄", "👶", "🧒", "👦", "👧", "🧑", "👱", "👨", "👱‍♂️", "👨‍🦰", "👨‍🦱", "👨‍🦳", "👨‍🦲", "🧔", "👩", "👱‍♀️", "👩‍🦰", "👩‍🦱", "👩‍🦳", "👩‍🦲", "🧓", "👴", "👵", "🙍", "🙍‍♂️", "🙍‍♀️", "🙎", "🙎‍♂️", "🙎‍♀️", "🙅", "🙅‍♂️", "🙅‍♀️", "🙆", "🙆‍♂️", "🙆‍♀️", "💁", "💁‍♂️", "💁‍♀️", "🙋", "🙋‍♂️", "🙋‍♀️", "🙇", "🙇‍♂️", "🙇‍♀️", "🤦", "🤦‍♂️", "🤦‍♀️", "🤷", "🤷‍♂️", "🤷‍♀️", "👨‍⚕️", "👩‍⚕️", "👨‍🎓", "👩‍🎓", "👨‍🏫", "👩‍🏫", "👨‍⚖️", "👩‍⚖️", "👨‍🌾", "👩‍🌾", "👨‍🍳", "👩‍🍳", "👨‍🔧", "👩‍🔧", "👨‍🏭", "👩‍🏭", "👨‍💼", "👩‍💼", "👨‍🔬", "👩‍🔬", "👨‍💻", "👩‍💻", "👨‍🎤", "👩‍🎤", "👨‍🎨", "👩‍🎨", "👨‍✈️", "👩‍✈️", "👨‍🚀", "👩‍🚀", "👨‍🚒", "👩‍🚒", "👮", "👮‍♂️", "👮‍♀️", "🕵", "🕵️‍♂️", "🕵️‍♀️", "💂", "💂‍♂️", "💂‍♀️", "👷", "👷‍♂️", "👷‍♀️", "🤴", "👸", "👳", "👳‍♂️", "👳‍♀️", "👲", "🧕", "🤵", "👰", "🤰", "🤱", "👼", "🎅", "🤶", "🦸", "🦸‍♂️", "🦸‍♀️", "🦹", "🦹‍♂️", "🦹‍♀️", "🧙", "🧙‍♂️", "🧙‍♀️", "🧚", "🧚‍♂️", "🧚‍♀️", "🧛", "🧛‍♂️", "🧛‍♀️", "🧜", "🧜‍♂️", "🧜‍♀️", "🧝", "🧝‍♂️", "🧝‍♀️", "🧞", "🧞‍♂️", "🧞‍♀️", "🧟", "🧟‍♂️", "🧟‍♀️", "💆", "💆‍♂️", "💆‍♀️", "💇", "💇‍♂️", "💇‍♀️", "🚶", "🚶‍♂️", "🚶‍♀️", "🏃", "🏃‍♂️", "🏃‍♀️", "💃", "🕺", "🕴", "👯", "👯‍♂️", "👯‍♀️", "🧖", "🧖‍♂️", "🧖‍♀️", "🧗", "🧗‍♂️", "🧗‍♀️", "🤺", "🏇", "⛷", "🏂", "🏌", "🏌️‍♂️", "🏌️‍♀️", "🏄", "🏄‍♂️", "🏄‍♀️", "🚣", "🚣‍♂️", "🚣‍♀️", "🏊", "🏊‍♂️", "🏊‍♀️", "⛹", "⛹️‍♂️", "⛹️‍♀️", "🏋", "🏋️‍♂️", "🏋️‍♀️", "🚴", "🚴‍♂️", "🚴‍♀️", "🚵", "🚵‍♂️", "🚵‍♀️", "🤸", "🤸‍♂️", "🤸‍♀️", "🤼", "🤼‍♂️", "🤼‍♀️", "🤽", "🤽‍♂️", "🤽‍♀️", "🤾", "🤾‍♂️", "🤾‍♀️", "🤹", "🤹‍♂️", "🤹‍♀️", "🧘", "🧘‍♂️", "🧘‍♀️", "🛀", "🛌", "👭", "👫", "👬", "💏", "👩‍❤️‍💋‍👨", "👨‍❤️‍💋‍👨", "👩‍❤️‍💋‍👩", "💑", "👩‍❤️‍👨", "👨‍❤️‍👨", "👩‍❤️‍👩", "👪", "👨‍👩‍👦", "👨‍👩‍👧", "👨‍👩‍👧‍👦", "👨‍👩‍👦‍👦", "👨‍👩‍👧‍👧", "👨‍👨‍👦", "👨‍👨‍👧", "👨‍👨‍👧‍👦", "👨‍👨‍👦‍👦", "👨‍👨‍👧‍👧", "👩‍👩‍👦", "👩‍👩‍👧", "👩‍👩‍👧‍👦", "👩‍👩‍👦‍👦", "👩‍👩‍👧‍👧", "👨‍👦", "👨‍👦‍👦", "👨‍👧", "👨‍👧‍👦", "👨‍👧‍👧", "👩‍👦", "👩‍👦‍👦", "👩‍👧", "👩‍👧‍👦", "👩‍👧‍👧", "🗣", "👤", "👥"] },
      { en: "Animals", ru: "Животные", items: ["🐵", "🐒", "🦍", "🐶", "🐕", "🐩", "🐺", "🦊", "🦝", "🐱", "🐈", "🦁", "🐯", "🐅", "🐆", "🐴", "🐎", "🦄", "🦓", "🦌", "🐮", "🐂", "🐃", "🐄", "🐷", "🐖", "🐗", "🐽", "🐏", "🐑", "🐐", "🐪", "🐫", "🦙", "🦒", "🐘", "🦏", "🦛", "🐭", "🐁", "🐀", "🐹", "🐰", "🐇", "🐿", "🦔", "🦇", "🐻", "🐨", "🐼", "🦘", "🦡", "🐾", "🦃", "🐔", "🐓", "🐣", "🐤", "🐥", "🐦", "🐧", "🕊", "🦅", "🦆", "🦢", "🦉", "🦚", "🦜", "🐸", "🐊", "🐢", "🦎", "🐍", "🐲", "🐉", "🦕", "🦖", "🐳", "🐋", "🐬", "🐟", "🐠", "🐡", "🦈", "🐙", "🐚", "🐌", "🦋", "🐛", "🐜", "🐝", "🐞", "🦗", "🕷", "🕸", "🦂", "🦟", "🦠"] },
      { en: "Nature", ru: "Природа", items: ["💐", "🌸", "💮", "🏵", "🌹", "🥀", "🌺", "🌻", "🌼", "🌷", "🌱", "🌲", "🌳", "🌴", "🌵", "🌾", "🌿", "☘", "🍀", "🍁", "🍂", "🍃"] },
      { en: "Food & drink", ru: "Еда и напитки", items: ["🍇", "🍈", "🍉", "🍊", "🍋", "🍌", "🍍", "🥭", "🍎", "🍏", "🍐", "🍑", "🍒", "🍓", "🥝", "🍅", "🥥", "🥑", "🍆", "🥔", "🥕", "🌽", "🌶", "🥒", "🥬", "🥦", "🍄", "🥜", "🌰", "🍞", "🥐", "🥖", "🥨", "🥯", "🥞", "🧀", "🍖", "🍗", "🥩", "🥓", "🍔", "🍟", "🍕", "🌭", "🥪", "🌮", "🌯", "🥙", "🥚", "🍳", "🥘", "🍲", "🥣", "🥗", "🍿", "🧂", "🥫", "🍱", "🍘", "🍙", "🍚", "🍛", "🍜", "🍝", "🍠", "🍢", "🍣", "🍤", "🍥", "🥮", "🍡", "🥟", "🥠", "🥡", "🦀", "🦞", "🦐", "🦑", "🍦", "🍧", "🍨", "🍩", "🍪", "🎂", "🍰", "🧁", "🥧", "🍫", "🍬", "🍭", "🍮", "🍯", "🍼", "🥛", "☕", "🍵", "🍶", "🍾", "🍷", "🍸", "🍹", "🍺", "🍻", "🥂", "🥃", "🥤", "🥢", "🍽", "🍴", "🥄", "🔪", "🏺"] },
      { en: "Travel & places", ru: "Места и путешествия", items: ["🌍", "🌎", "🌏", "🌐", "🗺", "🗾", "🧭", "🏔", "⛰", "🌋", "🗻", "🏕", "🏖", "🏜", "🏝", "🏞", "🏟", "🏛", "🏗", "🧱", "🏘", "🏚", "🏠", "🏡", "🏢", "🏣", "🏤", "🏥", "🏦", "🏨", "🏩", "🏪", "🏫", "🏬", "🏭", "🏯", "🏰", "💒", "🗼", "🗽", "⛪", "🕌", "🕍", "⛩", "🕋", "⛲", "⛺", "🌁", "🌃", "🏙", "🌄", "🌅", "🌆", "🌇", "🌉", "♨", "🌌", "🎠", "🎡", "🎢", "💈", "🎪", "🚂", "🚃", "🚄", "🚅", "🚆", "🚇", "🚈", "🚉", "🚊", "🚝", "🚞", "🚋", "🚌", "🚍", "🚎", "🚐", "🚑", "🚒", "🚓", "🚔", "🚕", "🚖", "🚗", "🚘", "🚙", "🚚", "🚛", "🚜", "🏎", "🏍", "🛵", "🚲", "🛴", "🛹", "🚏", "🛣", "🛤", "🛢", "⛽", "🚨", "🚥", "🚦", "🛑", "🚧", "⚓", "⛵", "🛶", "🚤", "🛳", "⛴", "🛥", "🚢", "✈", "🛩", "🛫", "🛬", "💺", "🚁", "🚟", "🚠", "🚡", "🛰", "🚀", "🛸", "🛎", "🧳", "⌛", "⏳", "⌚", "⏰", "⏱", "⏲", "🕰", "🕛", "🕧", "🕐", "🕜", "🕑", "🕝", "🕒", "🕞", "🕓", "🕟", "🕔", "🕠", "🕕", "🕡", "🕖", "🕢", "🕗", "🕣", "🕘", "🕤", "🕙", "🕥", "🕚", "🕦", "🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘", "🌙", "🌚", "🌛", "🌜", "🌡", "☀", "🌝", "🌞", "⭐", "🌟", "🌠", "☁", "⛅", "⛈", "🌤", "🌥", "🌦", "🌧", "🌨", "🌩", "🌪", "🌫", "🌬", "🌀", "🌈", "🌂", "☂", "☔", "⛱", "⚡", "❄", "☃", "⛄", "☄", "🔥", "💧", "🌊"] },
      { en: "Activities & events", ru: "Мероприятия и праздники", items: ["🎃", "🎄", "🎆", "🎇", "🧨", "✨", "🎈", "🎉", "🎊", "🎋", "🎍", "🎎", "🎏", "🎐", "🎑", "🧧", "🎀", "🎁", "🎗", "🎟", "🎫", "🎖", "🏆", "🏅", "🥇", "🥈", "🥉", "⚽", "⚾", "🥎", "🏀", "🏐", "🏈", "🏉", "🎾", "🥏", "🎳", "🏏", "🏑", "🏒", "🥍", "🏓", "🏸", "🥊", "🥋", "🥅", "⛳", "⛸", "🎣", "🎽", "🎿", "🛷", "🥌", "🎯", "🎱", "🔮", "🧿", "🎮", "🕹", "🎰", "🎲", "🧩", "🧸", "♠", "♥", "♦", "♣", "♟", "🃏", "🀄", "🎴", "🎭", "🖼", "🎨", "🧵", "🧶"] },
      { en: "Objects", ru: "Объекты и вещи", items: ["👓", "🕶", "🥽", "🥼", "👔", "👕", "👖", "🧣", "🧤", "🧥", "🧦", "👗", "👘", "👙", "👚", "👛", "👜", "👝", "🛍", "🎒", "👞", "👟", "🥾", "🥿", "👠", "👡", "👢", "👑", "👒", "🎩", "🎓", "🧢", "⛑", "📿", "💄", "💍", "💎", "🔇", "🔈", "🔉", "🔊", "📢", "📣", "📯", "🔔", "🔕", "🎼", "🎵", "🎶", "🎙", "🎚", "🎛", "🎤", "🎧", "📻", "🎷", "🎸", "🎹", "🎺", "🎻", "🥁", "📱", "📲", "☎", "📞", "📟", "📠", "🔋", "🔌", "💻", "🖥", "🖨", "⌨", "🖱", "🖲", "💽", "💾", "💿", "📀", "🧮", "🎥", "🎞", "📽", "🎬", "📺", "📷", "📸", "📹", "📼", "🔍", "🔎", "🕯", "💡", "🔦", "🏮", "📔", "📕", "📖", "📗", "📘", "📙", "📚", "📓", "📒", "📃", "📜", "📄", "📰", "🗞", "📑", "🔖", "🏷", "💰", "💴", "💵", "💶", "💷", "💸", "💳", "🧾", "💹", "💱", "💲", "✉", "📧", "📨", "📩", "📤", "📥", "📦", "📫", "📪", "📬", "📭", "📮", "🗳", "✏", "✒", "🖋", "🖊", "🖌", "🖍", "📝", "💼", "📁", "📂", "🗂", "📅", "📆", "🗒", "🗓", "📇", "📈", "📉", "📊", "📋", "📌", "📍", "📎", "🖇", "📏", "📐", "✂", "🗃", "🗄", "🗑", "🔒", "🔓", "🔏", "🔐", "🔑", "🗝", "🔨", "⛏", "⚒", "🛠", "🗡", "⚔", "🔫", "🏹", "🛡", "🔧", "🔩", "⚙", "🗜", "⚖", "🔗", "⛓", "🧰", "🧲", "⚗", "🧪", "🧫", "🧬", "🔬", "🔭", "📡", "💉", "💊", "🚪", "🛏", "🛋", "🚽", "🚿", "🛁", "🧴", "🧷", "🧹", "🧺", "🧻", "🧼", "🧽", "🧯", "🛒", "🚬", "⚰", "⚱", "🗿"] },
      { en: "Symbols", ru: "Символы", items: ["🏧", "🚮", "🚰", "♿", "🚹", "🚺", "🚻", "🚼", "🚾", "🛂", "🛃", "🛄", "🛅", "⚠", "🚸", "⛔", "🚫", "🚳", "🚭", "🚯", "🚱", "🚷", "📵", "🔞", "☢", "☣", "⬆", "↗", "➡", "↘", "⬇", "↙", "⬅", "↖", "↕", "↔", "↩", "↪", "⤴", "⤵", "🔃", "🔄", "🔙", "🔚", "🔛", "🔜", "🔝", "🛐", "⚛", "🕉", "✡", "☸", "☯", "✝", "☦", "☪", "☮", "🕎", "🔯", "♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓", "⛎", "🔀", "🔁", "🔂", "▶", "⏩", "⏭", "⏯", "◀", "⏪", "⏮", "🔼", "⏫", "🔽", "⏬", "⏸", "⏹", "⏺", "⏏", "🎦", "🔅", "🔆", "📶", "📳", "📴", "♀", "♂", "⚕", "♾", "♻", "⚜", "🔱", "📛", "🔰", "⭕", "✅", "☑", "✔", "✖", "❌", "❎", "➕", "➖", "➗", "➰", "➿", "〽", "✳", "✴", "❇", "‼", "⁉", "❓", "❔", "❕", "❗", "〰", "©", "®", "™", "#️⃣", "*️⃣", "0️⃣", "1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣", "🔟", "🔠", "🔡", "🔢", "🔣", "🔤", "🅰", "🆎", "🅱", "🆑", "🆒", "🆓", "ℹ", "🆔", "Ⓜ", "🆕", "🆖", "🅾", "🆗", "🅿", "🆘", "🆙", "🆚", "🈁", "🈂", "🈷", "🈶", "🈯", "🉐", "🈹", "🈚", "🈲", "🉑", "🈸", "🈴", "🈳", "㊗", "㊙", "🈺", "🈵", "🔴", "🔵", "⚪", "⚫", "⬜", "⬛", "◼", "◻", "◽", "◾", "▫", "▪", "🔶", "🔷", "🔸", "🔹", "🔺", "🔻", "💠", "🔘", "🔲", "🔳"] },
      { en: "Flags", ru: "Флаги", items: ["🏁", "🚩", "🎌", "🏴", "🏳", "🏳️‍🌈", "🏴‍☠️", "🇦🇨", "🇦🇩", "🇦🇪", "🇦🇫", "🇦🇬", "🇦🇮", "🇦🇱", "🇦🇲", "🇦🇴", "🇦🇶", "🇦🇷", "🇦🇸", "🇦🇹", "🇦🇺", "🇦🇼", "🇦🇽", "🇦🇿", "🇧🇦", "🇧🇧", "🇧🇩", "🇧🇪", "🇧🇫", "🇧🇬", "🇧🇭", "🇧🇮", "🇧🇯", "🇧🇱", "🇧🇲", "🇧🇳", "🇧🇴", "🇧🇶", "🇧🇷", "🇧🇸", "🇧🇹", "🇧🇻", "🇧🇼", "🇧🇾", "🇧🇿", "🇨🇦", "🇨🇨", "🇨🇩", "🇨🇫", "🇨🇬", "🇨🇭", "🇨🇮", "🇨🇰", "🇨🇱", "🇨🇲", "🇨🇳", "🇨🇴", "🇨🇵", "🇨🇷", "🇨🇺", "🇨🇻", "🇨🇼", "🇨🇽", "🇨🇾", "🇨🇿", "🇩🇪", "🇩🇬", "🇩🇯", "🇩🇰", "🇩🇲", "🇩🇴", "🇩🇿", "🇪🇦", "🇪🇨", "🇪🇪", "🇪🇬", "🇪🇭", "🇪🇷", "🇪🇸", "🇪🇹", "🇪🇺", "🇫🇮", "🇫🇯", "🇫🇰", "🇫🇲", "🇫🇴", "🇫🇷", "🇬🇦", "🇬🇧", "🇬🇩", "🇬🇪", "🇬🇫", "🇬🇬", "🇬🇭", "🇬🇮", "🇬🇱", "🇬🇲", "🇬🇳", "🇬🇵", "🇬🇶", "🇬🇷", "🇬🇸", "🇬🇹", "🇬🇺", "🇬🇼", "🇬🇾", "🇭🇰", "🇭🇲", "🇭🇳", "🇭🇷", "🇭🇹", "🇭🇺", "🇮🇨", "🇮🇩", "🇮🇪", "🇮🇱", "🇮🇲", "🇮🇳", "🇮🇴", "🇮🇶", "🇮🇷", "🇮🇸", "🇮🇹", "🇯🇪", "🇯🇲", "🇯🇴", "🇯🇵", "🇰🇪", "🇰🇬", "🇰🇭", "🇰🇮", "🇰🇲", "🇰🇳", "🇰🇵", "🇰🇷", "🇰🇼", "🇰🇾", "🇰🇿", "🇱🇦", "🇱🇧", "🇱🇨", "🇱🇮", "🇱🇰", "🇱🇷", "🇱🇸", "🇱🇹", "🇱🇺", "🇱🇻", "🇱🇾", "🇲🇦", "🇲🇨", "🇲🇩", "🇲🇪", "🇲🇫", "🇲🇬", "🇲🇭", "🇲🇰", "🇲🇱", "🇲🇲", "🇲🇳", "🇲🇴", "🇲🇵", "🇲🇶", "🇲🇷", "🇲🇸", "🇲🇹", "🇲🇺", "🇲🇻", "🇲🇼", "🇲🇽", "🇲🇾", "🇲🇿", "🇳🇦", "🇳🇨", "🇳🇪", "🇳🇫", "🇳🇬", "🇳🇮", "🇳🇱", "🇳🇴", "🇳🇵", "🇳🇷", "🇳🇺", "🇳🇿", "🇴🇲", "🇵🇦", "🇵🇪", "🇵🇫", "🇵🇬", "🇵🇭", "🇵🇰", "🇵🇱", "🇵🇲", "🇵🇳", "🇵🇷", "🇵🇸", "🇵🇹", "🇵🇼", "🇵🇾", "🇶🇦", "🇷🇪", "🇷🇴", "🇷🇸", "🇷🇺", "🇷🇼", "🇸🇦", "🇸🇧", "🇸🇨", "🇸🇩", "🇸🇪", "🇸🇬", "🇸🇭", "🇸🇮", "🇸🇯", "🇸🇰", "🇸🇱", "🇸🇲", "🇸🇳", "🇸🇴", "🇸🇷", "🇸🇸", "🇸🇹", "🇸🇻", "🇸🇽", "🇸🇾", "🇸🇿", "🇹🇦", "🇹🇨", "🇹🇩", "🇹🇫", "🇹🇬", "🇹🇭", "🇹🇯", "🇹🇰", "🇹🇱", "🇹🇲", "🇹🇳", "🇹🇴", "🇹🇷", "🇹🇹", "🇹🇻", "🇹🇼", "🇹🇿", "🇺🇦", "🇺🇬", "🇺🇲", "🇺🇳", "🇺🇸", "🇺🇾", "🇺🇿", "🇻🇦", "🇻🇨", "🇻🇪", "🇻🇬", "🇻🇮", "🇻🇳", "🇻🇺", "🇼🇫", "🇼🇸", "🇽🇰", "🇾🇪", "🇾🇹", "🇿🇦", "🇿🇲", "🇿🇼", "🏴󠁧󠁢󠁥󠁮󠁧󠁿", "🏴󠁧󠁢󠁳󠁣󠁴󠁿", "🏴󠁧󠁢󠁷󠁬󠁳󠁿"] },
    ]
    const GEAR = 'M12 9a3 3 0 100 6 3 3 0 000-6zM19.4 15a1.7 1.7 0 00.3 1.9l.1.1a2 2 0 01-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 01-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.9.3l-.1.1a2 2 0 01-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.9 1.7 1.7 0 00-1.5-1H3a2 2 0 010-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.9l-.1-.1a2 2 0 012.8-2.8l.1.1a1.7 1.7 0 001.9.3H9a1.7 1.7 0 001-1.5V3a2 2 0 014 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.9-.3l.1-.1a2 2 0 012.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.9V9a1.7 1.7 0 001.5 1H21a2 2 0 010 4h-.1a1.7 1.7 0 00-1.5 1z'

    /** @type {any} */
    let runtime = null
    /** @type {((key: string, vars?: Record<string, string | number>) => string) | null} */
    let translate = null
    /** @type {any} */
    let localeService = null
    let settingsOpener = null

    function interpolate(template, vars) {
      if (vars === undefined) return template
      let text = template
      for (const [name, value] of Object.entries(vars)) text = text.split(`{${name}}`).join(String(value))
      return text
    }

    function browserLanguage() {
      const raw = typeof navigator === 'undefined' ? 'en' : String(navigator.language || 'en')
      return raw.toLowerCase().startsWith('ru') ? 'ru' : 'en'
    }

    function currentLanguage() {
      const active = localeService?.getSnapshot?.().active
      if (typeof active === 'string' && active.length > 0) {
        return active.toLowerCase().startsWith('ru') ? 'ru' : 'en'
      }
      return browserLanguage()
    }

    function t(key, vars) {
      if (translate !== null) {
        const translated = translate(key, vars)
        if (translated !== key) return translated
      }
      return interpolate((currentLanguage() === 'ru' ? RU : EN)[key] ?? EN[key] ?? key, vars)
    }

    function loadJson(key) {
      try {
        const parsed = JSON.parse(localStorage.getItem(key) ?? 'null')
        return parsed !== null && typeof parsed === 'object' ? parsed : null
      } catch {
        return null
      }
    }

    function normalizeStyle(saved) {
      const style = { ...DEFAULTS, ...(saved ?? {}) }
      const legacy = { none: '100', small: '90', large: '110' }
      if (legacy[style.size] !== undefined) style.size = legacy[style.size]
      const size = Number(style.size)
      if (!Number.isFinite(size) || size < 60 || size > 130) style.size = '100'
      const indent = Number(style.indent)
      if (!Number.isFinite(indent) || indent < 0 || indent > 20) style.indent = DEFAULTS.indent
      if (!/^#[0-9a-f]{6}$/i.test(String(style.colorCustom))) style.colorCustom = DEFAULTS.colorCustom
      if (style.color === 'accent') style.color = '#4dabf7'
      else if (style.color === 'muted') style.color = '#ced4da'
      if (style.color !== 'none' && !/^#[0-9a-f]{6}$/i.test(String(style.color))) {
        style.color = 'none'
      }
      const family = typeof style.font === 'string' ? style.font.slice(FAMILY_PREFIX.length).trim() : ''
      const knownFont = style.font === 'none' || style.font === 'mono' || style.font === 'serif'
      if (!knownFont && !(typeof style.font === 'string' && style.font.startsWith(FAMILY_PREFIX) && family.length > 0)) {
        style.font = 'none'
      }
      return style
    }

    function pickStyle(value) {
      const source = value !== null && typeof value === 'object' ? value : {}
      const picked = {}
      for (const key of STYLE_FIELDS) {
        if (Object.prototype.hasOwnProperty.call(source, key)) picked[key] = source[key]
      }
      return normalizeStyle(picked)
    }

    function normalizeTheme(value) {
      if (value === null || typeof value !== 'object') return null
      const name = typeof value.name === 'string'
        ? value.name.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 40)
        : ''
      if (name.length === 0) return null
      const sidebarColor = /^#[0-9a-f]{6}$/i.test(String(value.sidebarColor)) ? String(value.sidebarColor) : ''
      const mainColor = /^#[0-9a-f]{6}$/i.test(String(value.mainColor)) ? String(value.mainColor) : ''
      const transparency = Number(value.sidebarTransparency)
      const chatStyle = value.chatStyle !== null && typeof value.chatStyle === 'object'
        && !Array.isArray(value.chatStyle)
        ? normalizeStyle(value.chatStyle)
        : null
      const rowGap = Number(value.rowGap)
      return {
        id: typeof value.id === 'string' && value.id.length > 0
          ? value.id
          : `theme-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
        name,
        createdAt: Number.isFinite(Number(value.createdAt)) ? Number(value.createdAt) : Date.now(),
        chat: pickStyle(value.chat),
        project: pickStyle(value.project),
        chatStyle,
        topbar: value.topbar === 'default' ? 'default' : 'compact',
        rowGap: Number.isInteger(rowGap) && rowGap >= -16 && rowGap <= 16 ? String(rowGap) : '2',
        sidebarColor,
        mainColor,
        sidebarTransparency: Number.isInteger(transparency) && transparency >= 0 && transparency <= 100
          ? String(transparency)
          : '0',
      }
    }

    function loadThemes() {
      const saved = loadJson(THEMES_KEY)
      if (saved === null || saved.version !== 1 || !Array.isArray(saved.themes)) {
        return { version: 1, themes: [], presets: {} }
      }
      const themes = saved.themes.slice(0, 30).map(normalizeTheme).filter(theme => theme !== null)
      const rawLight = saved?.presets?.light
      const light = rawLight !== null && typeof rawLight === 'object'
        ? normalizeTheme({ ...rawLight, name: 'light' })
        : null
      const rawDark = saved?.presets?.dark
      const dark = rawDark !== null && typeof rawDark === 'object'
        ? normalizeTheme({ ...rawDark, name: 'dark' })
        : null
      const rawBnv = saved?.presets?.bnv
      const bnv = rawBnv !== null && typeof rawBnv === 'object'
        ? normalizeTheme({ ...rawBnv, name: 'bnv' })
        : null
      return {
        version: 1,
        themes,
        presets: {
          ...(light === null ? {} : { light }),
          ...(dark === null ? {} : { dark }),
          ...(bnv === null ? {} : { bnv }),
        },
      }
    }

    function loadStyles() {
      const saved = loadJson(STYLE_KEY)
      return {
        chat: normalizeStyle(saved?.chat),
        project: normalizeStyle(saved?.project),
      }
    }

    function loadChatStyle() {
      const saved = loadJson(SELECTED_STYLE_KEY)
      if (saved !== null && saved !== undefined) return normalizeStyle(saved)
      // Carry over the style configured for a single chat by 1.4.0.
      const legacy = loadJson('dsh.bnv-workspace.chat-styles.v1')
      const entries = Object.values(legacy ?? {})
      return entries.length === 1 ? normalizeStyle(entries[0]) : null
    }

    function loadIcons() {
      const saved = loadJson(ICON_KEY)
      return {
        sessions: { ...(saved?.sessions ?? {}) },
        projects: { ...(saved?.projects ?? {}) },
      }
    }

    function loadItemColors() {
      const saved = loadJson(COLOR_KEY)
      const clean = (map) => Object.fromEntries(
        Object.entries(map ?? {}).filter(([, value]) => /^#[0-9a-f]{6}$/i.test(String(value))),
      )
      return { sessions: clean(saved?.sessions), projects: clean(saved?.projects) }
    }

    function loadTopbar() {
      const saved = loadJson(TOPBAR_KEY)
      return saved?.topbar === 'default' ? 'default' : 'compact'
    }

    function loadRowGap() {
      const saved = loadJson(TOPBAR_KEY)
      const value = Number(saved?.rowGap)
      return Number.isInteger(value) && value >= -16 && value <= 16 ? String(value) : '2'
    }

    function loadSidebar() {
      const saved = loadJson(TOPBAR_KEY)
      const transparency = Number(saved?.sidebarTransparency)
      const legacyOpacity = Number(saved?.sidebarOpacity)
      const initial = Number.isInteger(transparency) && transparency >= 0 && transparency <= 100
        ? transparency
        : Number.isInteger(legacyOpacity) && legacyOpacity >= 0 && legacyOpacity <= 100 ? 100 - legacyOpacity : 0
      return {
        color: /^#[0-9a-f]{6}$/i.test(String(saved?.sidebarColor)) ? String(saved.sidebarColor) : '',
        transparency: String(initial),
        mainColor: /^#[0-9a-f]{6}$/i.test(String(saved?.mainColor)) ? String(saved.mainColor) : '',
      }
    }

    const initialStyles = loadStyles()
    const initialSidebar = loadSidebar()
    const initialThemes = loadThemes()
    const store = {
      styles: initialStyles,
      themes: initialThemes.themes,
      lightPreset: initialThemes.presets.light ?? null,
      darkPreset: initialThemes.presets.dark ?? null,
      bnvPreset: initialThemes.presets.bnv ?? null,
      icons: loadIcons(),
      itemColors: loadItemColors(),
      chatStyle: loadChatStyle(),
      topbar: loadTopbar(),
      rowGap: loadRowGap(),
      sidebarColor: initialSidebar.color,
      sidebarTransparency: initialSidebar.transparency,
      mainColor: initialSidebar.mainColor,
      dialog: null,
      notice: null,
    }
    function makePreset(name, background, foreground) {
      return normalizeTheme({
        name,
        chat: { ...normalizeStyle(store.styles.chat), color: foreground, colorCustom: foreground },
        project: { ...normalizeStyle(store.styles.project), color: foreground, colorCustom: foreground },
        chatStyle: store.chatStyle === null ? null : normalizeStyle(store.chatStyle),
        topbar: store.topbar,
        rowGap: store.rowGap,
        sidebarColor: background,
        sidebarTransparency: '0',
        mainColor: foreground,
      })
    }
    function makeCurrentPreset(name) {
      return normalizeTheme({
        name,
        chat: normalizeStyle(store.styles.chat),
        project: normalizeStyle(store.styles.project),
        chatStyle: store.chatStyle === null ? null : normalizeStyle(store.chatStyle),
        topbar: store.topbar,
        rowGap: store.rowGap,
        sidebarColor: store.sidebarColor,
        sidebarTransparency: store.sidebarTransparency,
        mainColor: store.mainColor,
      })
    }
    function persistPresets(presets) {
      const saved = loadJson(THEMES_KEY)
      const next = {
        version: 1,
        themes: Array.isArray(saved?.themes) ? saved.themes : [],
        presets,
        presetsVersion: 5,
      }
      if (!persist(THEMES_KEY, next)) return false
      if (presets.light !== undefined) store.lightPreset = presets.light
      if (presets.dark !== undefined) store.darkPreset = presets.dark
      if (presets.bnv !== undefined) store.bnvPreset = presets.bnv
      return true
    }
    function seedThemePresets() {
      const saved = loadJson(THEMES_KEY)
      const presets = { ...(saved?.presets ?? {}) }
      const needLight = store.lightPreset === null || (saved?.presetsVersion ?? 0) < 4
      const needDark = store.darkPreset === null
      const needBnv = store.bnvPreset === null
      if (!needLight && !needDark && !needBnv) return
      if (needLight) {
        const light = makePreset('light', '#f5f5f5', '#1f2937')
        if (light !== null) presets.light = light
      }
      if (needDark) {
        const dark = makePreset('dark', '#000000', '#e5e7eb')
        if (dark !== null) presets.dark = dark
      }
      if (needBnv) {
        const bnv = makeCurrentPreset('bnv')
        if (bnv !== null) presets.bnv = bnv
      }
      const chatStyle = store.chatStyle === null ? null : normalizeStyle(store.chatStyle)
      for (const name of ['light', 'dark', 'bnv']) {
        if (presets[name] === undefined) continue
        const patch = {}
        if (presets[name].chatStyle === undefined) patch.chatStyle = chatStyle
        if (presets[name].topbar === undefined) patch.topbar = store.topbar
        if (presets[name].rowGap === undefined) patch.rowGap = store.rowGap
        if (Object.keys(patch).length > 0) presets[name] = { ...presets[name], ...patch }
      }
      persistPresets(presets)
    }
    seedThemePresets()
    const listeners = new Set()

    function update(patch) {
      Object.assign(store, patch)
      for (const listener of [...listeners]) listener()
    }

    function useSnapshot() {
      const [, force] = React.useState(0)
      React.useEffect(() => {
        const listener = () => force(value => value + 1)
        listeners.add(listener)
        return () => { listeners.delete(listener) }
      }, [])
      return store
    }

    function persist(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value))
        return true
      } catch {
        return false
      }
    }

    function saveStyles(next) {
      if (!persist(STYLE_KEY, next)) {
        update({ notice: { id: Date.now(), text: t('settings.err.storage') } })
        return
      }
      update({ styles: next })
    }

    function saveThemes(themes) {
      if (themes.length > 30) {
        update({ notice: { id: Date.now(), text: t('general.themes.err.limit') } })
        return false
      }
      const next = {
        version: 1,
        themes: themes.slice(0, 30),
        presets: {
          ...(store.lightPreset === null ? {} : { light: store.lightPreset }),
          ...(store.darkPreset === null ? {} : { dark: store.darkPreset }),
          ...(store.bnvPreset === null ? {} : { bnv: store.bnvPreset }),
        },
        presetsVersion: 5,
      }
      if (!persist(THEMES_KEY, next)) {
        update({ notice: { id: Date.now(), text: t('settings.err.storage') } })
        return false
      }
      update({ themes: next.themes })
      return true
    }

    function captureTheme(name) {
      return {
        id: `theme-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
        name: String(name).replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 40),
        createdAt: Date.now(),
        chat: normalizeStyle(store.styles.chat),
        project: normalizeStyle(store.styles.project),
        chatStyle: store.chatStyle === null ? null : normalizeStyle(store.chatStyle),
        topbar: store.topbar,
        rowGap: store.rowGap,
        sidebarColor: store.sidebarColor,
        sidebarTransparency: store.sidebarTransparency,
        mainColor: store.mainColor,
      }
    }

    function styleEquals(a, b) {
      return STYLE_FIELDS.every(key => String(a[key]) === String(b[key]))
    }

    function builtinThemes() {
      return BUILTIN_THEMES.map(theme => {
        const preset = theme.id === 'builtin-light'
          ? store.lightPreset
          : theme.id === 'builtin-dark'
            ? store.darkPreset
            : theme.id === 'builtin-bnv' ? store.bnvPreset : null
        return preset !== null
          ? { ...theme, ...preset, id: theme.id, name: theme.name, full: true }
          : theme
      })
    }

    function themeMatches(theme) {
      const backgroundMatches = String(store.sidebarColor).toLowerCase() === String(theme.sidebarColor ?? '').toLowerCase()
        && String(store.sidebarTransparency) === String(theme.sidebarTransparency ?? '0')
        && String(store.mainColor).toLowerCase() === String(theme.mainColor ?? '').toLowerCase()
        && store.topbar === (theme.topbar === 'default' ? 'default' : 'compact')
        && String(store.rowGap) === String(theme.rowGap ?? '2')
      const chatStyleMatches = theme.chatStyle === null
        ? store.chatStyle === null
        : store.chatStyle !== null && styleEquals(theme.chatStyle, store.chatStyle)
      if (theme.full === true) {
        return backgroundMatches
          && chatStyleMatches
          && styleEquals(theme.chat, store.styles.chat)
          && styleEquals(theme.project, store.styles.project)
      }
      if (theme.id.startsWith('builtin-')) {
        const color = String(theme.chat.color).toLowerCase()
        return backgroundMatches
          && String(store.styles.chat.color).toLowerCase() === color
          && String(store.styles.project.color).toLowerCase() === color
      }
      return backgroundMatches
        && chatStyleMatches
        && styleEquals(theme.chat, store.styles.chat)
        && styleEquals(theme.project, store.styles.project)
    }

    function applyTheme(theme) {
      if (theme.full === true) {
        saveStyles({ chat: pickStyle(theme.chat), project: pickStyle(theme.project) })
      } else if (theme.id.startsWith('builtin-')) {
        const color = theme.chat.color
        saveStyles({
          chat: { ...normalizeStyle(store.styles.chat), color, colorCustom: color },
          project: { ...normalizeStyle(store.styles.project), color, colorCustom: color },
        })
      } else {
        saveStyles({ chat: pickStyle(theme.chat), project: pickStyle(theme.project) })
      }
      saveTopbar(theme.topbar === 'default' ? 'default' : 'compact')
      saveRowGap(theme.rowGap ?? '2')
      saveSidebar({ color: theme.sidebarColor, transparency: theme.sidebarTransparency })
      saveMainColor(theme.mainColor ?? '')
      if (theme.full === true || !theme.id.startsWith('builtin-')) {
        saveChatStyle(theme.chatStyle === null ? null : normalizeStyle(theme.chatStyle))
      }
    }

    function effectiveTheme(theme) {
      if (theme.full === true || !theme.id.startsWith('builtin-')) return theme
      const color = theme.chat.color
      return {
        ...theme,
        topbar: store.topbar,
        rowGap: store.rowGap,
        chat: { ...normalizeStyle(store.styles.chat), color, colorCustom: color },
        project: { ...normalizeStyle(store.styles.project), color, colorCustom: color },
      }
    }

    function themeDisplayName(theme) {
      if (typeof theme.name === 'string') return theme.name
      const language = currentLanguage()
      return theme.name?.[language] ?? theme.name?.en ?? 'Theme'
    }

    function serializeTheme(theme) {
      return JSON.stringify({
        kind: 'bnv-workspace-theme',
        version: 1,
        name: themeDisplayName(theme),
        chat: pickStyle(theme.chat),
        project: pickStyle(theme.project),
        chatStyle: theme.chatStyle === null ? null : pickStyle(theme.chatStyle),
        topbar: theme.topbar === 'default' ? 'default' : 'compact',
        rowGap: String(theme.rowGap ?? '2'),
        sidebarColor: theme.sidebarColor ?? '',
        sidebarTransparency: String(theme.sidebarTransparency ?? '0'),
        mainColor: theme.mainColor ?? '',
      }, null, 2)
    }

    function parseThemeText(text) {
      let value
      try {
        value = JSON.parse(text)
      } catch {
        return { ok: false, code: 'parse' }
      }
      if (value === null || typeof value !== 'object') return { ok: false, code: 'shape' }
      if (value.kind !== 'bnv-workspace-theme') return { ok: false, code: 'kind' }
      if (value.version !== 1) return { ok: false, code: 'version' }
      if (value.chat === null || typeof value.chat !== 'object' || Array.isArray(value.chat)
        || value.project === null || typeof value.project !== 'object' || Array.isArray(value.project)) {
        return { ok: false, code: 'shape' }
      }
      const name = typeof value.name === 'string' ? value.name : ''
      const theme = normalizeTheme({
        name: name.trim().length > 0 ? name : t('general.themes.importedName'),
        chat: value.chat,
        project: value.project,
        chatStyle: value.chatStyle,
        topbar: value.topbar,
        rowGap: value.rowGap,
        sidebarColor: value.sidebarColor,
        sidebarTransparency: value.sidebarTransparency,
        mainColor: value.mainColor,
      })
      return theme === null ? { ok: false, code: 'shape' } : { ok: true, theme }
    }

    function downloadTheme(theme) {
      const source = effectiveTheme(theme)
      const blob = new Blob([serializeTheme(source)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      const slug = themeDisplayName(source).toLowerCase().replace(/[^a-z0-9а-яё]+/gi, '-').replace(/^-|-$/g, '') || 'theme'
      link.href = url
      link.download = `bnv-${slug}.json`
      document.body.appendChild(link)
      link.click()
      link.remove()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    }

    function saveIcons(next) {
      if (!persist(ICON_KEY, next)) {
        update({ notice: { id: Date.now(), text: t('icon.err.storage') } })
        return false
      }
      update({ icons: next })
      return true
    }

    function saveItemColors(next) {
      if (!persist(COLOR_KEY, next)) {
        update({ notice: { id: Date.now(), text: t('settings.err.storage') } })
        return false
      }
      update({ itemColors: next })
      return true
    }

    function saveChatStyle(next) {
      const ok = next === null ? persist(SELECTED_STYLE_KEY, null) : persist(SELECTED_STYLE_KEY, next)
      if (!ok) {
        update({ notice: { id: Date.now(), text: t('settings.err.storage') } })
        return
      }
      update({ chatStyle: next })
    }

    function itemColorOf(itemColors, scope, id) {
      return scope === 'project' ? itemColors.projects[id] : itemColors.sessions[id]
    }

    function setItemColor(scope, id, color) {
      const key = scope === 'project' ? 'projects' : 'sessions'
      return saveItemColors({ ...store.itemColors, [key]: { ...store.itemColors[key], [id]: color } })
    }

    function clearItemColor(scope, id) {
      const key = scope === 'project' ? 'projects' : 'sessions'
      if (store.itemColors[key][id] === undefined) return
      const next = { ...store.itemColors[key] }
      delete next[id]
      saveItemColors({ ...store.itemColors, [key]: next })
    }

    function saveGeneral(patch) {
      const value = {
        topbar: store.topbar,
        rowGap: store.rowGap,
        sidebarColor: store.sidebarColor,
        sidebarTransparency: store.sidebarTransparency,
        mainColor: store.mainColor,
        ...patch,
      }
      if (!persist(TOPBAR_KEY, value)) {
        update({ notice: { id: Date.now(), text: t('settings.err.storage') } })
        return
      }
      update(patch)
    }

    function saveTopbar(value) {
      saveGeneral({ topbar: value })
    }

    function saveRowGap(value) {
      saveGeneral({ rowGap: value })
    }

    function saveSidebar(patch) {
      saveGeneral({
        sidebarColor: patch.color ?? store.sidebarColor,
        sidebarTransparency: patch.transparency ?? store.sidebarTransparency,
      })
    }

    function saveMainColor(value) {
      saveGeneral({ mainColor: value })
    }

    function panelEntries() {
      if (runtime === null) return []
      const slots = runtime.get('slots')
      if (slots === undefined || slots === null || typeof slots.entriesOfSlot !== 'function') return []
      try {
        return slots.entriesOfSlot('sidebar.panellist')
          .map((entry) => {
            const rawLabel = entry.options?.label
            return { id: entry.options?.id, label: typeof rawLabel === 'function' ? rawLabel() : rawLabel }
          })
          .filter(entry => typeof entry.id === 'string' && typeof entry.label === 'string')
      } catch {
        return []
      }
    }

    function notify(text) {
      update({ notice: { id: Date.now(), text } })
    }

    function requestIcon(scope, targetId, targetName) {
      update({ dialog: { kind: 'icon', scope, targetId, targetName } })
    }

    function requestDelete(targetKind, id, title, count) {
      update({ dialog: { kind: 'delete', target: targetKind, id, title, count } })
    }

    function closeDialog() {
      update({ dialog: null })
    }

    function builtin(id) {
      return BUILTIN.find(icon => icon.id === id)
    }

    function builtinDataUrl(id) {
      const icon = builtin(id)
      if (icon === undefined) return null
      const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" '
        + `stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${icon.d}"/></svg>`
      return `data:image/svg+xml,${encodeURIComponent(svg)}`
    }

    function iconSpec(icons, scope, id) {
      return scope === 'project' ? icons.projects[id] : icons.sessions[id]
    }

    function setIcon(scope, id, spec) {
      const key = scope === 'project' ? 'projects' : 'sessions'
      const icons = { ...store.icons, [key]: { ...store.icons[key], [id]: spec } }
      return saveIcons(icons)
    }

    function removeIcon(scope, id) {
      const key = scope === 'project' ? 'projects' : 'sessions'
      if (store.icons[key][id] === undefined) return
      const next = { ...store.icons[key] }
      delete next[id]
      saveIcons({ ...store.icons, [key]: next })
    }

    function glyph(spec, size) {
      if (typeof spec !== 'string') return null
      if (spec.startsWith('builtin:')) {
        const icon = builtin(spec.slice('builtin:'.length))
        if (icon === undefined) return null
        return h('svg', {
          width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true, fill: 'none',
          stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round',
        }, h('path', { d: icon.d }))
      }
      if (spec.startsWith('data:')) {
        return h('img', { src: spec.slice('data:'.length), width: size, height: size, alt: '' })
      }
      if (spec.startsWith('emoji:')) {
        return h('span', {
          className: 'bnv-emoji-icon',
          style: { fontSize: `${size}px`, lineHeight: 1 },
        }, spec.slice('emoji:'.length))
      }
      return null
    }

    function nameCss(styles) {
      const build = (scope) => {
        const style = styles[scope]
        const rules = []
        if (style.case === 'upper') rules.push('text-transform:uppercase')
        if (style.case === 'lower') rules.push('text-transform:lowercase')
        if (style.case === 'capitalize') rules.push('text-transform:capitalize')
        if (style.font === 'mono') rules.push("font-family:ui-monospace,'Cascadia Mono',Consolas,monospace")
        else if (style.font === 'serif') rules.push("font-family:Georgia,'Times New Roman',serif")
        else if (typeof style.font === 'string' && style.font.startsWith(FAMILY_PREFIX)) {
          const family = style.font.slice(FAMILY_PREFIX.length).replace(/["'\\]/g, '').trim()
          if (family.length > 0) rules.push(`font-family:"${family}"`)
        }
        if (style.weight === 'medium') rules.push('font-weight:500')
        if (style.weight === 'bold') rules.push('font-weight:700')
        const color = style.color === 'accent' ? 'var(--dsw-alias-brand-primary)'
          : style.color === 'muted' ? 'var(--dsw-alias-label-secondary)'
            : /^#[0-9a-f]{6}$/i.test(String(style.color)) ? style.color : 'var(--dsw-alias-label-primary)'
        rules.push(`color:${color}`)
        const size = Number(style.size)
        if (Number.isFinite(size) && size >= 60 && size <= 130 && size !== 100) rules.push(`font-size:${size}%`)
        if (style.tracking === 'narrow') rules.push('letter-spacing:-0.02em')
        if (style.tracking === 'wide') rules.push('letter-spacing:0.04em')
        const rowRules = []
        if (scope === 'chat') {
          const indent = Number(style.indent)
          if (Number.isFinite(indent) && indent > 0) {
            rowRules.push('[data-row-key^="session:"]{padding-inline-start:calc('
              + 'var(--dsh-sidebar-row-padding) - var(--dsh-sidebar-paint-inset)'
              + ` + var(--dsh-workspace-indent, 0px) + ${indent}px)}`)
          }
        }
        if (rules.length === 0) return rowRules.join('')
        const selector = scope === 'chat'
          ? '[data-row-key^="session:"] > span:nth-child(2) > span'
          : '[data-row-key^="workspace:"] > span:nth-child(3) > span'
        const iconSelector = scope === 'chat'
          ? '[data-row-key^="session:"] > span:first-child'
          : '[data-row-key^="workspace:"] > span:first-child'
        const scheduleMark = scope === 'chat'
          ? `[data-row-key^="session:"] [data-session-schedule-mark]{color:${color} !important}`
          : ''
        return rowRules.join('') + `${iconSelector}{color:${color}}` + scheduleMark
          + `${selector}{${rules.join(';')}}`
      }
      return build('chat') + build('project')
    }

    function projectIconCss(icons) {
      const rules = []
      for (const [id, spec] of Object.entries(icons.projects)) {
        if (!/^[A-Za-z0-9_-]+$/.test(id)) continue
        const cell = `[data-row-key="workspace:${id}"]>span:nth-child(1)`
        if (typeof spec !== 'string') continue
        if (spec.startsWith('builtin:')) {
          const url = builtinDataUrl(spec.slice('builtin:'.length))
          if (url === null) continue
          rules.push(`${cell}>svg{display:none}`)
          rules.push(`${cell}::before{content:'';display:inline-block;width:16px;height:16px;`
            + `background-color:currentColor;-webkit-mask:url("${url}") center/contain no-repeat;`
            + `mask:url("${url}") center/contain no-repeat}`)
        } else if (spec.startsWith('data:')) {
          const url = spec.slice('data:'.length)
          rules.push(`${cell}>svg{display:none}`)
          rules.push(`${cell}::before{content:'';display:inline-block;width:16px;height:16px;`
            + `background:url("${url}") center/contain no-repeat}`)
        } else if (spec.startsWith('emoji:')) {
          const char = spec.slice('emoji:'.length).replace(/["\\]/g, '')
          if (char.length === 0) continue
          rules.push(`${cell}>svg{display:none}`)
          rules.push(`${cell}::before{content:"${char}";display:inline-flex;align-items:center;`
            + `justify-content:center;width:16px;height:16px;font-size:14px;line-height:1}`)
        }
      }
      return rules.join('')
    }

    /**
     * A full style for one exact chat. It is emitted after the shared chat
     * rules, so every declared property wins for that row.
     */
    function chatStyleCss(style, id) {
      if (style === null || style === undefined || typeof id !== 'string' || !/^[A-Za-z0-9_-]+$/.test(id)) return ''
      const transform = style.case === 'upper' ? 'uppercase'
        : style.case === 'lower' ? 'lowercase'
          : style.case === 'capitalize' ? 'capitalize' : 'none'
      let family = 'inherit'
      if (style.font === 'mono') family = "ui-monospace,'Cascadia Mono',Consolas,monospace"
      else if (style.font === 'serif') family = "Georgia,'Times New Roman',serif"
      else if (typeof style.font === 'string' && style.font.startsWith(FAMILY_PREFIX)) {
        const name = style.font.slice(FAMILY_PREFIX.length).replace(/["'\\]/g, '').trim()
        if (name.length > 0) family = `"${name}"`
      }
      const weight = style.weight === 'medium' ? '500' : style.weight === 'bold' ? '700' : 'normal'
      const color = style.color === 'accent' ? 'var(--dsw-alias-brand-primary)'
        : style.color === 'muted' ? 'var(--dsw-alias-label-secondary)'
          : /^#[0-9a-f]{6}$/i.test(String(style.color)) ? style.color : 'inherit'
      const size = Number(style.size)
      const tracking = style.tracking === 'narrow' ? '-0.02em' : style.tracking === 'wide' ? '0.04em' : 'normal'
      return `[data-row-key="session:${id}"] > span:first-child{color:${color}}`
        + `[data-row-key="session:${id}"] [data-session-schedule-mark]{color:${color} !important}`
        + `[data-row-key="session:${id}"] > span:nth-child(2) > span{`
        + `text-transform:${transform};font-family:${family};font-weight:${weight};`
        + `color:${color};font-size:${Number.isFinite(size) ? size : 100}%;letter-spacing:${tracking}}`
    }

    function itemColorCss(itemColors) {
      const rules = []
      for (const [id, color] of Object.entries(itemColors.sessions)) {
        if (!/^[A-Za-z0-9_-]+$/.test(id) || !/^#[0-9a-f]{6}$/i.test(String(color))) continue
        rules.push(`[data-row-key="session:${id}"]>span:first-child{color:${color}}`)
        rules.push(`[data-row-key="session:${id}"] [data-session-schedule-mark]{color:${color} !important}`)
        rules.push(`[data-row-key="session:${id}"]>span:nth-child(2)>span{color:${color}}`)
      }
      for (const [id, color] of Object.entries(itemColors.projects)) {
        if (!/^[A-Za-z0-9_-]+$/.test(id) || !/^#[0-9a-f]{6}$/i.test(String(color))) continue
        rules.push(`[data-row-key="workspace:${id}"]>span:first-child{color:${color}}`)
        rules.push(`[data-row-key="workspace:${id}"]>span:nth-child(3)>span{color:${color}}`)
      }
      return rules.join('')
    }

    function rowGapCss(value) {
      const gap = Number(value)
      if (!Number.isFinite(gap) || gap < -16 || gap > 16) return ''
      const rows = '[data-row-key^="session:"],[data-row-key^="workspace:"],[data-row-key^="overflow:"]'
      if (gap >= 0) return `${rows}{margin-top:${gap}px}`
      // Negative spacing must shrink the row itself: a negative margin would
      // overlap the next row and leave the selected highlight covering it.
      return `${rows}{margin-top:0}`
        + `[data-row-key^="session:"]{height:max(18px,calc(32px + ${gap}px))}`
    }

    function sidebarCss(color, transparency) {
      if (!/^#[0-9a-f]{6}$/i.test(String(color))) return ''
      const level = Number(transparency)
      const alpha = Number.isFinite(level) ? Math.min(100, Math.max(0, 100 - level)) : 100
      const value = alpha === 100 ? color : `color-mix(in srgb, ${color} ${alpha}%, transparent)`
      // Paint the sidebar root itself; the window frame and title row share
      // the theme token and stay untouched.
      return `div:has(> div > [data-sidebar-scrollport]){background-color:${value} !important}`
    }

    function sidebarTextCss(color) {
      if (!/^#[0-9a-f]{6}$/i.test(String(color))) return ''
      const root = 'div:has(> div > [data-sidebar-scrollport])'
      return `${root}{--dsw-alias-label-primary:${color};`
        + `--dsw-alias-label-secondary:${color};--dsw-alias-label-tertiary:${color}}`
    }

    function themeSidebarColor() {
      if (typeof document === 'undefined') return '#1e1e1e'
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue('--dsw-specific-sidebar-fill').trim()
      if (raw.length === 0) return '#1e1e1e'
      const probe = document.createElement('div')
      probe.style.color = raw
      document.body.appendChild(probe)
      const resolved = getComputedStyle(probe).color
      probe.remove()
      const match = resolved.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/)
      if (match === null) return '#1e1e1e'
      return '#' + [match[1], match[2], match[3]]
        .map(value => Number(value).toString(16).padStart(2, '0')).join('')
    }

    const CSS = `
      .bnv-menu-row{display:flex;align-items:center;gap:8px;width:100%;padding:6px 10px;margin:0;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;text-align:left;cursor:pointer}
      .bnv-menu-row:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 9%,transparent)}
      .bnv-menu-danger{color:var(--dsw-alias-state-error-primary)}
      .bnv-menu-danger:hover{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 12%,transparent)}
      .bnv-brand-actions{display:flex;align-items:center;gap:4px}
      [data-sidebar-scrollport] + span[aria-hidden="true"]{display:none}
      .bnv-brand-actions .bnv-panel-btn{width:26px;height:26px}
      .bnv-brand-actions .bnv-brand-new{margin-left:0}
      html[data-bnv-topbar="compact"] *:has(> div > .bnv-row-marker){display:none}
      .bnv-panel-btn{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;padding:0;border:0;border-radius:7px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;flex-shrink:0}
      .bnv-panel-btn:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 9%,transparent);color:var(--dsw-alias-label-primary)}
      .bnv-panel-btn-active{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 16%,transparent);color:var(--dsw-alias-label-primary)}
      .bnv-brand-new{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;margin-left:8px;padding:0;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 14%,transparent);color:var(--dsw-alias-label-primary);vertical-align:middle;cursor:pointer}
      .bnv-brand-new:hover{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 22%,transparent)}
      html[data-bnv-topbar="compact"] [data-sidebar-scrollport] nav{display:none}
      html[data-bnv-topbar="compact"]:not([data-windows-titlebar]) [data-sidebar-collapsed]:not([data-sidebar-drawer]) [data-sidebar-scrollport] nav{display:flex}
      .bnv-backdrop{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(0,0,0,.38);pointer-events:auto}
      .bnv-dialog{width:min(470px,calc(100vw - 32px));max-height:calc(100vh - 48px);overflow:auto;display:flex;flex-direction:column;gap:12px;padding:18px;border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:0 18px 48px rgba(0,0,0,.28);font:13px/1.5 inherit}
      .bnv-dialog h2{margin:0;font-size:15px;font-weight:600;line-height:1.35}
      .bnv-dialog p{margin:0;color:var(--dsw-alias-label-secondary)}
      .bnv-dialog strong{color:var(--dsw-alias-label-primary);font-weight:600}
      .bnv-error{margin:0;padding:8px 10px;border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 14%,transparent);color:var(--dsw-alias-state-error-primary)}
      .bnv-actions{display:flex;justify-content:flex-end;gap:8px;margin-top:4px}
      .bnv-btn{padding:6px 14px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:inherit;cursor:pointer}
      .bnv-btn:hover{border-color:var(--dsw-alias-label-secondary)}
      .bnv-btn:disabled{opacity:.55;cursor:default}
      .bnv-btn-danger{border-color:transparent;background:var(--dsw-alias-state-error-primary);color:#fff}
      .bnv-btn-danger:hover{border-color:transparent;filter:brightness(1.06)}
      .bnv-chips{display:flex;flex-wrap:wrap;gap:6px}
      .bnv-slider{display:flex;align-items:center;gap:10px;min-width:200px}
      .bnv-slider input[type="range"]{width:150px;accent-color:var(--dsw-alias-brand-primary);cursor:pointer}
      .bnv-slider-value{min-width:52px;text-align:right;font-size:12px;color:var(--dsw-alias-label-secondary);font-variant-numeric:tabular-nums}
      .bnv-chip{padding:4px 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;cursor:pointer}
      .bnv-chip:hover{border-color:var(--dsw-alias-label-secondary)}
      .bnv-chip[aria-pressed="true"]{border-color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 18%,transparent);color:var(--dsw-alias-label-primary);font-weight:500}
      .bnv-swatch{flex:none;width:22px;height:22px;padding:0;border:1px solid var(--dsw-alias-border-l1);border-radius:50%;cursor:pointer}
      .bnv-swatch:hover{transform:scale(1.08)}
      .bnv-swatch[aria-pressed="true"]{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px}
      .bnv-themes{display:flex;flex-direction:column;gap:8px;padding-bottom:8px;border-bottom:1px solid var(--dsw-alias-border-l1)}
      .bnv-themes-line{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
      .bnv-themes-controls{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
      .bnv-theme-select{min-width:160px;max-width:260px}
      .bnv-icon-btn{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;padding:0;border:1px solid var(--dsw-alias-border-l1);border-radius:7px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;flex:none}
      .bnv-icon-btn:hover:not(:disabled){border-color:var(--dsw-alias-label-secondary);color:var(--dsw-alias-label-primary)}
      .bnv-icon-btn:disabled{opacity:.4;cursor:default}
      .bnv-theme-prompt{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
      .bnv-theme-input{flex:1;min-width:160px;max-width:260px;padding:6px 10px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px}
      .bnv-color{width:32px;height:24px;padding:0;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:transparent;cursor:pointer}
      .bnv-color[data-active="true"]{border-color:var(--dsw-alias-brand-primary)}
      .bnv-select{max-width:240px;padding:5px 8px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;cursor:pointer}
      .bnv-icon-block{display:flex;flex-direction:column;gap:8px;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l1)}
      .bnv-group-label{font-size:11px;letter-spacing:.04em;text-transform:uppercase;color:var(--dsw-alias-label-secondary)}
      .bnv-icon-grid{display:flex;flex-wrap:wrap;gap:6px}
      .bnv-icon-choice{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:transparent;color:var(--dsw-alias-label-primary);cursor:pointer}
      .bnv-icon-choice:hover{border-color:var(--dsw-alias-label-secondary)}
      .bnv-icon-choice[aria-pressed="true"]{border-color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 18%,transparent);color:var(--dsw-alias-label-primary)}
      .bnv-icon-choice-danger{width:auto;padding:0 10px;color:var(--dsw-alias-state-error-primary)}
      .bnv-icon-choice-danger[aria-pressed="true"]{background:transparent;color:var(--dsw-alias-state-error-primary)}
      .bnv-upload{display:inline-flex;align-items:center;justify-content:center;height:32px;padding:0 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;color:var(--dsw-alias-label-primary);cursor:pointer}
      .bnv-upload:hover{border-color:var(--dsw-alias-label-secondary)}
      .bnv-upload input{display:none}
      .bnv-row-icon{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;color:inherit}
      .bnv-row-icon img{display:block;border-radius:4px}
      .bnv-emoji-icon{display:inline-flex;align-items:center;justify-content:center;width:16px;height:16px;overflow:hidden}
      .bnv-emoji-sections{display:flex;flex-direction:column;gap:10px;max-height:280px;overflow-y:auto;padding:2px}
      .bnv-emoji-section{display:flex;flex-direction:column}
      .bnv-emoji-section-label{margin-bottom:4px;font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary)}
      .bnv-emoji-grid{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;padding:2px}
      .bnv-emoji-choice{display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;padding:0;border:0;border-radius:6px;background:transparent;font-size:16px;line-height:1;cursor:pointer}
      .bnv-emoji-choice:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 9%,transparent)}
      .bnv-emoji-choice[aria-pressed="true"]{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 18%,transparent)}
      .bnv-settings{display:flex;flex-direction:column;gap:16px;max-width:720px;color:var(--dsw-alias-label-primary)}
      .bnv-settings-title{margin:0;font-size:16px;line-height:24px;font-weight:500;color:var(--dsw-alias-label-primary)}
      .bnv-tabs{display:flex;align-items:stretch;gap:24px;padding:0 2px;border-bottom:1px solid var(--dsw-alias-border-l1);flex-shrink:0}
      .bnv-tab{position:relative;display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 4px;border:0;background:transparent;font:inherit;font-size:14px;line-height:38px;white-space:nowrap;flex-shrink:0;color:var(--dsw-alias-label-secondary);cursor:pointer;transition:color 120ms ease}
      .bnv-tab:hover{color:var(--dsw-alias-label-primary)}
      .bnv-tab[aria-selected="true"]{color:var(--dsw-alias-label-primary);font-weight:600}
      .bnv-tab[aria-selected="true"]::after{content:'';position:absolute;left:0;right:0;bottom:-1px;height:2px;border-radius:1px;background:var(--dsw-alias-brand-primary)}
      .bnv-tab-icon{display:inline-flex;align-items:center;flex-shrink:0}
      .bnv-settings-scope{display:flex;flex-direction:column;gap:2px}
      .bnv-settings-row{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:10px 0;border-bottom:0.5px solid var(--dsw-alias-border-l2)}
      .bnv-settings-row:last-child{border-bottom:none}
      .bnv-settings-label{font-size:13px;line-height:20px;color:var(--dsw-alias-label-secondary)}
      .bnv-settings-hint{margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
      .bnv-settings-subhead{margin:18px 0 10px;padding-top:14px;border-top:1px solid var(--dsw-alias-border-l1);font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary)}
      .bnv-settings-actions{display:flex;justify-content:flex-end;padding-top:8px}
      .bnv-settings-footer{display:flex;align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:12px;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l1)}
      .bnv-confirm-text{font-size:13px;line-height:20px;color:var(--dsw-alias-label-primary)}
      .bnv-confirm-actions{display:flex;gap:8px}
      .bnv-toast{position:fixed;left:50%;bottom:24px;z-index:2147483001;transform:translateX(-50%);max-width:min(520px,calc(100vw - 32px));padding:8px 14px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);box-shadow:0 10px 28px rgba(0,0,0,.22);font:13px/1.4 inherit;pointer-events:auto}
    `

    function strokeGlyph(d, size = 14) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true, fill: 'none',
        stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round',
      }, h('path', { d }))
    }

    const Trash = () => strokeGlyph('M3 6h18M8 6V4h8v2M5 6l1 15h12l1-15M10 11v6M14 11v6')
    const ThemeUpload = () => strokeGlyph('M12 21V9M7 14l5-5 5 5M5 3h14')
    const ThemeDownload = () => strokeGlyph('M12 3v12M7 10l5 5 5-5M5 21h14')
    const ThemeSave = () => strokeGlyph('M5 3h11l3 3v15H5zM8 3v6h8V3M8 21v-7h8v7')
    const Gear = () => strokeGlyph(GEAR)

    function useEscape(handler) {
      React.useEffect(() => {
        const onKey = (event) => {
          if (event.key !== 'Escape') return
          event.stopPropagation()
          handler()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
      }, [handler])
    }

    function SessionAppearanceItem(props) {
      const callMenuHook = props.useMenuOpenState ?? (() => [false, () => {}])
      const [, setMenuOpen] = callMenuHook()
      return h('button', {
        type: 'button',
        role: 'menuitem',
        className: 'bnv-menu-row',
        onClick: (event) => {
          event.stopPropagation()
          setMenuOpen(false)
          requestIcon('chat', props.sessionId, props.displayTitle || '')
        },
      }, Gear(), h('span', null, t('menu.customize')))
    }

    function SessionDeleteItem(props) {
      const callMenuHook = props.useMenuOpenState ?? (() => [false, () => {}])
      const [, setMenuOpen] = callMenuHook()
      return h('button', {
        type: 'button',
        role: 'menuitem',
        className: 'bnv-menu-row bnv-menu-danger',
        onClick: (event) => {
          event.stopPropagation()
          setMenuOpen(false)
          requestDelete('session', props.sessionId, props.displayTitle || '')
        },
      }, Trash(), h('span', null, t('menu.delete')))
    }

    function ChatIcon(props) {
      const snapshot = useSnapshot()
      const spec = snapshot.icons.sessions[props.sessionId]
      if (spec === undefined) return null
      const content = glyph(spec, 14)
      if (content === null) return null
      return h('span', { className: 'bnv-row-icon', 'aria-hidden': true }, content)
    }

    function PanelIconButton({ item, renderFactorySlot, usePanelInfo, onPick }) {
      const active = typeof usePanelInfo === 'function'
        ? usePanelInfo(info => info.activePanelId === item.id)
        : false
      return h('button', {
        type: 'button',
        className: active ? 'bnv-panel-btn bnv-panel-btn-active' : 'bnv-panel-btn',
        title: item.label,
        'aria-label': item.label,
        'aria-current': active ? 'page' : undefined,
        onClick: (event) => { event.stopPropagation(); onPick(item.id) },
      }, typeof renderFactorySlot === 'function'
        ? renderFactorySlot('sidebar.panel.icon', { id: item.id, size: 16, active })
        : null)
    }

    function NewSessionAction(props) {
      const snapshot = useSnapshot()
      if (snapshot.topbar !== 'compact' || props.wide === false) return props.children
      return h('span', { className: 'bnv-row-marker', 'aria-hidden': true })
    }

    function usePanelEntries() {
      const [items, setItems] = React.useState([])
      React.useEffect(() => {
        const slots = runtime === null ? undefined : runtime.get('slots')
        if (slots === undefined || slots === null || typeof slots.subscribe !== 'function') {
          setItems(panelEntries())
          return undefined
        }
        const refresh = () => setItems(panelEntries())
        refresh()
        return slots.subscribe('sidebar.panellist', refresh)
      }, [])
      return items
    }

    function BrandCompactActions(props) {
      const items = usePanelEntries()
      const layout = runtime === null ? undefined : runtime.get('layout')
      const actionsRef = React.useRef(null)
      React.useLayoutEffect(() => {
        const alignRight = () => {
          const element = actionsRef.current
          if (element === null) return
          const button = element.closest('button')
          if (button === null) return
          element.style.transform = 'none'
          const target = button.getBoundingClientRect().right - 8
          const current = element.getBoundingClientRect().right
          const shift = Math.round(target - current)
          element.style.transform = shift > 0 ? `translateX(${shift}px)` : 'none'
        }
        alignRight()
        const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(alignRight) : null
        if (observer !== null) observer.observe(document.body)
        window.addEventListener('resize', alignRight)
        return () => {
          if (observer !== null) observer.disconnect()
          window.removeEventListener('resize', alignRight)
        }
      }, [items.length])
      return h('span', { ref: actionsRef, className: 'bnv-brand-actions' },
        h('button', {
          type: 'button',
          className: 'bnv-brand-new',
          title: t('general.newSession'),
          'aria-label': t('general.newSession'),
          onClick: (event) => {
            event.stopPropagation()
            const ui = runtime === null ? undefined : runtime.get('uiWorkspace')
            if (ui !== undefined && ui !== null) ui.startSession()
          },
        }, strokeGlyph('M21 12a8 8 0 01-11.6 7.1L4 21l1.9-5.4A8 8 0 1121 12zM12 9v6M9 12h6', 16)),
        ...items.map(item => h(PanelIconButton, {
          key: item.id,
          item,
          renderFactorySlot: props.renderFactorySlot,
          usePanelInfo: props.usePanelInfo,
          onPick: (id) => { if (layout !== undefined && layout !== null) layout.selectPanel(id) },
        })),
        h('button', {
          type: 'button',
          className: 'bnv-panel-btn',
          title: t('general.settings'),
          'aria-label': t('general.settings'),
          onClick: (event) => { event.stopPropagation(); if (settingsOpener !== null) settingsOpener() },
        }, strokeGlyph(GEAR, 16)))
    }

    function SettingsLauncherCapture(props) {
      React.useEffect(() => {
        settingsOpener = typeof props.openSettings === 'function' ? props.openSettings : null
        return () => { settingsOpener = null }
      }, [])
      return null
    }

    function SettingsSection() {
      const snapshot = useSnapshot()
      const [tab, setTab] = React.useState('general')
      const [confirming, setConfirming] = React.useState(false)
      const [themeName, setThemeName] = React.useState('')
      const [themeError, setThemeError] = React.useState(null)
      const [themePrompt, setThemePrompt] = React.useState(false)
      const [themeConflict, setThemeConflict] = React.useState(null)
      const [themeDelete, setThemeDelete] = React.useState(false)
      const themeFileRef = React.useRef(null)
      const [fonts, setFonts] = React.useState(FONT_FALLBACK)
      React.useEffect(() => {
        let alive = true
        const api = typeof window === 'undefined' ? undefined : window.queryLocalFonts
        if (typeof api !== 'function') return undefined
        api.call(window).then((list) => {
          if (!alive) return
          const families = [...new Set((list ?? [])
            .map(entry => entry.family)
            .filter(name => typeof name === 'string' && name.length > 0))]
            .sort((a, b) => a.localeCompare(b))
          setFonts([...new Set([...FONT_FALLBACK, ...families])])
        }).catch(() => {})
        return () => { alive = false }
      }, [])
      const style = snapshot.styles[tab] ?? { ...DEFAULTS }
      const set = (key, value) => {
        const patch = key === 'color' && /^#[0-9a-f]{6}$/i.test(String(value))
          ? { color: value, colorCustom: value }
          : { [key]: value }
        saveStyles({ ...snapshot.styles, [tab]: { ...style, ...patch } })
      }
      const pickTab = (key) => { setTab(key); setConfirming(false) }
      const tabs = h('div', { className: 'bnv-tabs', role: 'tablist' },
        ...TABS.map(entry => h('button', {
          key: entry.key,
          type: 'button',
          role: 'tab',
          className: 'bnv-tab',
          'aria-selected': tab === entry.key ? 'true' : 'false',
          onClick: () => pickTab(entry.key),
        },
        h('span', { className: 'bnv-tab-icon', 'aria-hidden': true }, strokeGlyph(entry.icon, 16)),
        t(entry.label))))
      const renderGroupRows = (styleValue, onSet, groups) => {
        const fontChoices = [
          ['none', t('opt.font.default')],
          ['mono', t('opt.font.mono')],
          ['serif', t('opt.font.serif')],
          ...fonts.map(name => [FAMILY_PREFIX + name, name]),
        ]
        if (!fontChoices.some(([value]) => value === styleValue.font)) {
          fontChoices.push([styleValue.font, String(styleValue.font).slice(FAMILY_PREFIX.length)])
        }
        return h('div', { className: 'bnv-settings-scope' },
          ...groups.map(group => h('div', { className: 'bnv-settings-row', key: group.key },
            h('span', { className: 'bnv-settings-label' }, t(group.label)),
            group.key === 'font'
              ? h('select', {
                className: 'bnv-select',
                'aria-label': t('group.font'),
                value: styleValue.font,
                onChange: (event) => onSet('font', event.target.value),
              }, ...fontChoices.map(([value, label]) => h('option', { key: value, value }, label)))
              : group.key === 'size' || group.key === 'indent'
                ? h('div', { className: 'bnv-slider' },
                  h('input', {
                    type: 'range',
                    min: group.key === 'size' ? 60 : 0,
                    max: group.key === 'size' ? 130 : 20,
                    step: 1,
                    value: Number(styleValue[group.key]),
                    onChange: (event) => onSet(group.key, event.target.value),
                  }),
                  h('span', { className: 'bnv-slider-value' },
                    group.key === 'size' ? `${styleValue[group.key]}%` : `${styleValue[group.key]} px`))
              : h('div', { className: 'bnv-chips' },
                ...group.options.map(([value, label]) => h('button', {
                  key: value,
                  type: 'button',
                  className: 'bnv-chip',
                  'aria-pressed': styleValue[group.key] === value ? 'true' : 'false',
                  onClick: () => onSet(group.key, value),
                }, group.literal === true ? label : t(label))),
                ...(group.key === 'color' ? PALETTE.map(color => h('button', {
                  key: color,
                  type: 'button',
                  className: 'bnv-swatch',
                  style: { background: color },
                  title: color,
                  'aria-label': color,
                  'aria-pressed': String(styleValue.color).toLowerCase() === color ? 'true' : 'false',
                  onClick: () => onSet('color', color),
                })) : []),
                group.key === 'color' ? h('input', {
                  key: 'color-custom',
                  type: 'color',
                  className: 'bnv-color',
                  title: t('opt.color.custom'),
                  'aria-label': t('opt.color.custom'),
                  'data-active': /^#[0-9a-f]{6}$/i.test(styleValue.color) ? 'true' : 'false',
                  value: styleValue.colorCustom,
                  onChange: (event) => onSet('color', event.target.value),
                }) : null))))
      }
      const styleRows = renderGroupRows(style, set, GROUPS.filter(group => group.key !== 'indent' || tab === 'chat'))
      const selectedStyle = snapshot.chatStyle ?? snapshot.styles.chat ?? { ...DEFAULTS }
      const setSelected = (key, value) => {
        const base = snapshot.chatStyle ?? snapshot.styles.chat ?? { ...DEFAULTS }
        const patch = key === 'color' && /^#[0-9a-f]{6}$/i.test(String(value))
          ? { color: value, colorCustom: value }
          : { [key]: value }
        saveChatStyle(normalizeStyle({ ...base, ...patch }))
      }
      const resetSelected = () => {
        if (snapshot.chatStyle === null) return
        saveChatStyle(null)
      }
      const selectedSection = tab !== 'chat' ? null : h(React.Fragment, null,
        h('div', { className: 'bnv-settings-subhead' }, t('settings.chat.section')),
        h('p', { className: 'bnv-settings-hint' }, t('settings.chat.hint')),
        renderGroupRows(selectedStyle, setSelected, GROUPS.filter(group => group.key !== 'indent')),
        snapshot.chatStyle === null ? null : h('div', { className: 'bnv-settings-actions' },
          h('button', { type: 'button', className: 'bnv-btn', onClick: resetSelected }, t('settings.chat.reset'))))
      const setSidebarColor = (value) => saveSidebar({ color: value })
      const setSidebarTransparency = (value) => {
        saveSidebar({ color: snapshot.sidebarColor || themeSidebarColor(), transparency: value })
      }
      const slider = (value, min, max, onInput, suffix) => h('div', { className: 'bnv-slider' },
        h('input', {
          type: 'range',
          min,
          max,
          step: 1,
          value: Number(value),
          onChange: (event) => onInput(event.target.value),
        }),
        h('span', { className: 'bnv-slider-value' }, `${value}${suffix}`))
      const savedMatch = snapshot.themes.find(theme => themeMatches(theme))
      const builtinMatch = builtinThemes().find(theme => themeMatches(theme))
      const selectedThemeId = savedMatch?.id ?? builtinMatch?.id ?? 'custom'
      const closeThemePrompt = () => {
        setThemePrompt(false)
        setThemeConflict(null)
        setThemeError(null)
      }
      const openThemePrompt = () => {
        setThemePrompt(true)
        setThemeConflict(null)
        setThemeError(null)
        setThemeDelete(false)
        const builtinName = builtinMatch === undefined
          ? ''
          : currentLanguage() === 'ru' ? builtinMatch.name.ru : builtinMatch.name.en
        setThemeName(savedMatch?.name ?? builtinName)
      }
      const saveCurrentTheme = () => {
        const name = themeName.trim()
        if (name.length === 0) {
          setThemeError(t('general.themes.nameRequired'))
          return
        }
        const builtin = BUILTIN_THEMES.find(theme => [theme.name.en, theme.name.ru]
          .some(label => label.toLowerCase() === name.toLowerCase()))
        if (builtin !== undefined) {
          const key = builtin.id === 'builtin-light'
            ? 'light'
            : builtin.id === 'builtin-dark' ? 'dark' : 'bnv'
          const preset = key === 'bnv'
            ? makeCurrentPreset('bnv')
            : makePreset(key, builtin.sidebarColor, builtin.mainColor)
          if (preset === null) {
            setThemeError(t('general.themes.err.shape'))
            return
          }
          const presets = {
            ...(store.lightPreset === null ? {} : { light: store.lightPreset }),
            ...(store.darkPreset === null ? {} : { dark: store.darkPreset }),
            ...(store.bnvPreset === null ? {} : { bnv: store.bnvPreset }),
            [key]: preset,
          }
          if (!persistPresets(presets)) return
          closeThemePrompt()
          setThemeName('')
          update({ notice: { id: Date.now(), text: t('general.themes.saved') } })
          return
        }
        const existing = snapshot.themes.find(theme => theme.name.toLowerCase() === name.toLowerCase())
        if (existing !== undefined) {
          setThemeConflict(existing)
          return
        }
        if (snapshot.themes.length >= 30) {
          setThemeError(t('general.themes.err.limit'))
          return
        }
        const theme = captureTheme(name)
        if (theme.name.length === 0) {
          setThemeError(t('general.themes.nameRequired'))
          return
        }
        if (!saveThemes([...snapshot.themes, theme])) return
        closeThemePrompt()
        setThemeName('')
        update({ notice: { id: Date.now(), text: t('general.themes.saved') } })
      }
      const replaceTheme = () => {
        if (themeConflict === null) return
        const fresh = captureTheme(themeConflict.name)
        const next = snapshot.themes.map(theme => theme.id === themeConflict.id
          ? { ...fresh, id: theme.id, createdAt: theme.createdAt }
          : theme)
        if (!saveThemes(next)) return
        closeThemePrompt()
        setThemeName('')
        update({ notice: { id: Date.now(), text: t('general.themes.saved') } })
      }
      const deleteCurrentTheme = () => {
        if (savedMatch === undefined) return
        if (!saveThemes(snapshot.themes.filter(theme => theme.id !== savedMatch.id))) return
        setThemeDelete(false)
        update({ notice: { id: Date.now(), text: t('general.themes.deleted') } })
      }
      const exportCurrentTheme = () => {
        downloadTheme(savedMatch ?? builtinMatch ?? captureTheme(t('general.themes.currentName')))
      }
      const selectTheme = (id) => {
        setThemePrompt(false)
        setThemeConflict(null)
        setThemeDelete(false)
        setThemeError(null)
        if (id === 'custom') return
        const theme = builtinThemes().find(item => item.id === id)
          ?? snapshot.themes.find(item => item.id === id)
        if (theme !== undefined) applyTheme(theme)
      }
      const importTheme = async (file) => {
        if (file.size > 64 * 1024) {
          setThemeError(t('general.themes.err.size'))
          return
        }
        if (snapshot.themes.length >= 30) {
          setThemeError(t('general.themes.err.limit'))
          return
        }
        let text
        try {
          text = await file.text()
        } catch {
          setThemeError(t('general.themes.err.parse'))
          return
        }
        const parsed = parseThemeText(text)
        if (!parsed.ok) {
          setThemeError(t(`general.themes.err.${parsed.code}`))
          return
        }
        if (!saveThemes([...snapshot.themes, parsed.theme])) return
        setThemeError(null)
        update({ notice: { id: Date.now(), text: t('general.themes.imported') } })
      }
      const generalRows = h('div', { className: 'bnv-settings-scope' },
        h('div', { className: 'bnv-themes' },
          h('div', { className: 'bnv-themes-line' },
            h('span', { className: 'bnv-settings-label' }, t('general.themes.label')),
            h('div', { className: 'bnv-themes-controls' },
              h('select', {
                className: 'bnv-select bnv-theme-select',
                value: selectedThemeId,
                'aria-label': t('general.themes.label'),
                onChange: (event) => selectTheme(event.target.value),
              },
              h('option', { value: 'custom', disabled: true }, t('general.themes.custom')),
              h('optgroup', { label: t('general.themes.builtinGroup') },
                ...builtinThemes().map(theme => h('option', { key: theme.id, value: theme.id },
                  currentLanguage() === 'ru' ? theme.name.ru : theme.name.en))),
              snapshot.themes.length === 0 ? null : h('optgroup', { label: t('general.themes.savedGroup') },
                ...snapshot.themes.map(theme => h('option', { key: theme.id, value: theme.id }, theme.name)))),
              h('input', {
                ref: themeFileRef,
                type: 'file',
                accept: 'application/json,.json',
                style: { display: 'none' },
                onChange: (event) => {
                  const file = event.target.files?.[0]
                  event.target.value = ''
                  if (file) void importTheme(file)
                },
              }),
              h('button', {
                type: 'button',
                className: 'bnv-icon-btn',
                title: t('general.themes.import'),
                'aria-label': t('general.themes.import'),
                onClick: () => themeFileRef.current?.click(),
              }, h(ThemeUpload)),
              h('button', {
                type: 'button',
                className: 'bnv-icon-btn',
                title: t('general.themes.export'),
                'aria-label': t('general.themes.export'),
                onClick: exportCurrentTheme,
              }, h(ThemeDownload)),
              h('button', {
                type: 'button',
                className: 'bnv-icon-btn',
                title: t('general.themes.save'),
                'aria-label': t('general.themes.save'),
                onClick: openThemePrompt,
              }, h(ThemeSave)),
              h('button', {
                type: 'button',
                className: 'bnv-icon-btn',
                title: t('general.themes.deleteCurrent'),
                'aria-label': t('general.themes.deleteCurrent'),
                disabled: savedMatch === undefined,
                onClick: () => { setThemePrompt(false); setThemeConflict(null); setThemeDelete(true) },
              }, h(Trash)))),
          themeConflict !== null
            ? h('div', { className: 'bnv-theme-prompt' },
              h('span', { className: 'bnv-confirm-text' },
                t('general.themes.replaceQuestion', { name: themeConflict.name })),
              h('button', { type: 'button', className: 'bnv-btn bnv-btn-danger', onClick: replaceTheme }, t('general.themes.replace')),
              h('button', { type: 'button', className: 'bnv-btn', onClick: closeThemePrompt }, t('general.themes.cancel')))
            : themePrompt
              ? h('div', { className: 'bnv-theme-prompt' },
                h('input', {
                  type: 'text',
                  className: 'bnv-theme-input',
                  maxLength: 40,
                  autoFocus: true,
                  placeholder: t('general.themes.placeholder'),
                  value: themeName,
                  onChange: (event) => { setThemeName(event.target.value); setThemeError(null) },
                  onKeyDown: (event) => { if (event.key === 'Enter') saveCurrentTheme() },
                }),
                h('button', { type: 'button', className: 'bnv-btn', onClick: saveCurrentTheme }, t('general.themes.save')),
                h('button', { type: 'button', className: 'bnv-btn', onClick: closeThemePrompt }, t('general.themes.cancel')))
              : null,
          themeDelete && savedMatch !== undefined
            ? h('div', { className: 'bnv-theme-prompt' },
              h('span', { className: 'bnv-confirm-text' },
                t('general.themes.deleteQuestion', { name: savedMatch?.name ?? '' })),
              h('button', { type: 'button', className: 'bnv-btn bnv-btn-danger', onClick: deleteCurrentTheme }, t('general.themes.deleteCurrent')),
              h('button', { type: 'button', className: 'bnv-btn', onClick: () => setThemeDelete(false) }, t('general.themes.cancel')))
            : null,
          themeError === null ? null : h('p', { className: 'bnv-error', role: 'alert' }, themeError)),
        h('div', { className: 'bnv-settings-row' },
          h('span', { className: 'bnv-settings-label' }, t('general.topbar.label')),
          h('div', { className: 'bnv-chips' },
            ...['default', 'compact'].map(value => h('button', {
              key: value,
              type: 'button',
              className: 'bnv-chip',
              'aria-pressed': snapshot.topbar === value ? 'true' : 'false',
              onClick: () => saveTopbar(value),
            }, t(value === 'compact' ? 'general.topbar.compact' : 'general.topbar.default'))))),
        h('div', { className: 'bnv-settings-row' },
          h('span', { className: 'bnv-settings-label' }, t('general.rowgap.label')),
          slider(snapshot.rowGap, -16, 16, value => saveRowGap(value), ' px')),
        h('div', { className: 'bnv-settings-row' },
          h('span', { className: 'bnv-settings-label' }, t('general.sidebar.label')),
          h('div', { className: 'bnv-chips' },
            h('button', {
              type: 'button',
              className: 'bnv-chip',
              'aria-pressed': snapshot.sidebarColor === '' ? 'true' : 'false',
              onClick: () => saveSidebar({ color: '', transparency: '0' }),
            }, t('general.sidebar.default')),
            ...PALETTE.map(color => h('button', {
              key: color,
              type: 'button',
              className: 'bnv-swatch',
              style: { background: color },
              title: color,
              'aria-label': color,
              'aria-pressed': snapshot.sidebarColor === color ? 'true' : 'false',
              onClick: () => setSidebarColor(color),
            })),
            h('input', {
              type: 'color',
              className: 'bnv-color',
              title: t('opt.color.custom'),
              'aria-label': t('opt.color.custom'),
              'data-active': snapshot.sidebarColor === '' ? 'false' : 'true',
              value: snapshot.sidebarColor || themeSidebarColor(),
              onChange: (event) => setSidebarColor(event.target.value),
            }))),
        h('div', { className: 'bnv-settings-row' },
          h('span', { className: 'bnv-settings-label' }, t('general.maincolor.label')),
          h('div', { className: 'bnv-chips' },
            h('button', {
              type: 'button',
              className: 'bnv-chip',
              'aria-pressed': snapshot.mainColor === '' ? 'true' : 'false',
              onClick: () => saveMainColor(''),
            }, t('opt.color.default')),
            ...PALETTE.map(color => h('button', {
              key: color,
              type: 'button',
              className: 'bnv-swatch',
              style: { background: color },
              title: color,
              'aria-label': color,
              'aria-pressed': snapshot.mainColor === color ? 'true' : 'false',
              onClick: () => saveMainColor(color),
            })),
            h('input', {
              type: 'color',
              className: 'bnv-color',
              title: t('general.maincolor.label'),
              'aria-label': t('general.maincolor.label'),
              'data-active': snapshot.mainColor === '' ? 'false' : 'true',
              value: snapshot.mainColor || '#c7c9d1',
              onChange: (event) => saveMainColor(event.target.value),
            }))),
        h('div', { className: 'bnv-settings-row' },
          h('span', { className: 'bnv-settings-label' }, t('general.sidebar.opacity')),
          slider(snapshot.sidebarTransparency, 0, 100, value => setSidebarTransparency(value), '%')),
        h('p', { className: 'bnv-settings-hint' }, t('general.topbar.hint')))
      const reset = tab === 'general' ? null : h('div', { className: 'bnv-settings-footer' },
        confirming
          ? h(React.Fragment, null,
            h('span', { className: 'bnv-confirm-text', role: 'alert' },
              t(tab === 'project' ? 'reset.title.projects' : 'reset.title.chats')),
            h('div', { className: 'bnv-confirm-actions' },
              h('button', { type: 'button', className: 'bnv-btn', onClick: () => setConfirming(false) }, t('reset.cancel')),
              h('button', {
                type: 'button',
                className: 'bnv-btn',
                onClick: () => {
                  saveStyles({ ...snapshot.styles, [tab]: { ...DEFAULTS } })
                  setConfirming(false)
                },
              }, t('reset.confirm'))))
          : h('button', {
            type: 'button',
            className: 'bnv-btn',
            onClick: () => setConfirming(true),
          }, t(tab === 'project' ? 'settings.reset.projects' : 'settings.reset.chats')))
      return h('div', { className: 'bnv-settings' },
        h('h2', { className: 'bnv-settings-title' }, t('settings.title')),
        tabs,
        tab === 'general' ? generalRows : h(React.Fragment, null, styleRows, selectedSection),
        reset)
    }

    function SectionIcon(props) {
      const size = typeof props?.size === 'number' ? props.size : 16
      return strokeGlyph(GEAR, size)
    }

    function Overlay() {
      const snapshot = useSnapshot()
      const dialog = snapshot.dialog
      const [activeChatId, setActiveChatId] = React.useState(null)
      React.useEffect(() => {
        const read = () => {
          const sessions = runtime === null ? undefined : runtime.get('sessions')
          const list = sessions?.list?.getSnapshot?.()
          if (list === undefined || list === null) {
            setActiveChatId(null)
            return
          }
          const row = Object.values(list.byId).find(item => (item.retainedBy?.mainView ?? 0) > 0)
          setActiveChatId(row?.id ?? null)
        }
        read()
        const sessions = runtime === null ? undefined : runtime.get('sessions')
        const unsubscribe = sessions?.list?.subscribe?.(read)
        return () => { if (typeof unsubscribe === 'function') unsubscribe() }
      }, [])
      React.useEffect(() => {
        const root = document.documentElement
        if (snapshot.topbar === 'compact') root.setAttribute('data-bnv-topbar', 'compact')
        else root.removeAttribute('data-bnv-topbar')
        return () => root.removeAttribute('data-bnv-topbar')
      }, [snapshot.topbar])
      return h(React.Fragment, null,
        h('style', { key: 'bnv-style' }, CSS + nameCss(snapshot.styles) + projectIconCss(snapshot.icons)
          + itemColorCss(snapshot.itemColors) + chatStyleCss(snapshot.chatStyle, activeChatId)
          + rowGapCss(snapshot.rowGap) + sidebarCss(snapshot.sidebarColor, snapshot.sidebarTransparency)
          + sidebarTextCss(snapshot.mainColor)),
        dialog === null ? null : h('div', {
          key: 'bnv-backdrop',
          className: 'bnv-backdrop',
          onMouseDown: (event) => { if (event.target === event.currentTarget && dialog.kind === 'delete') closeDialog() },
        }, dialog.kind === 'icon' ? h(IconDialog, { key: 'icon' }) : h(DeleteDialog, { key: 'delete', dialog })),
        snapshot.notice === null ? null : h(Toast, { key: snapshot.notice.id, notice: snapshot.notice }))
    }

    function IconDialog() {
      const snapshot = useSnapshot()
      const dialog = snapshot.dialog
      const [error, setError] = React.useState(null)
      useEscape(closeDialog)
      const current = iconSpec(snapshot.icons, dialog.scope, dialog.targetId)
      const itemColor = itemColorOf(snapshot.itemColors, dialog.scope, dialog.targetId)
      const name = dialog.targetName || t('icon.untitled')
      const choose = (spec) => {
        setError(null)
        if (!setIcon(dialog.scope, dialog.targetId, spec)) setError(t('icon.err.storage'))
      }
      const upload = async (file) => {
        if (file === undefined) return
        if (!file.type.startsWith('image/')) {
          setError(t('icon.err.notImage'))
          return
        }
        try {
          choose(`data:${await downscale(file)}`)
        } catch {
          setError(t('icon.err.read'))
        }
      }
      return h('div', { className: 'bnv-dialog', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('icon.aria') },
        h('h2', null, t('icon.title')),
        h('p', null, t(dialog.scope === 'project' ? 'icon.projectTarget' : 'icon.chatTarget', { name })),
        h('div', { className: 'bnv-icon-block' },
          h('span', { className: 'bnv-group-label' }, t('icon.label')),
          h('div', { className: 'bnv-icon-grid' },
            ...(current === undefined ? [] : [h('span', { key: 'current', className: 'bnv-icon-choice', 'aria-hidden': true }, glyph(current, 16))]),
            ...BUILTIN.map(icon => h('button', {
              key: icon.id,
              type: 'button',
              className: 'bnv-icon-choice',
              title: icon.title[currentLanguage()],
              'aria-label': icon.title[currentLanguage()],
              'aria-pressed': current === `builtin:${icon.id}` ? 'true' : 'false',
              onClick: () => choose(`builtin:${icon.id}`),
            }, glyph(`builtin:${icon.id}`, 16))),
            h('label', { className: 'bnv-upload' }, t('icon.upload'),
              h('input', {
                type: 'file',
                accept: 'image/*',
                onChange: (event) => { void upload(event.target.files?.[0]); event.target.value = '' },
              })),
            ...(current === undefined ? [] : [h('button', {
              key: 'clear',
              type: 'button',
              className: 'bnv-icon-choice bnv-icon-choice-danger',
              onClick: () => { setError(null); removeIcon(dialog.scope, dialog.targetId) },
            }, t('icon.remove'))])),
          error === null ? null : h('p', { className: 'bnv-error', role: 'alert' }, error)),
        h('div', { className: 'bnv-icon-block' },
          h('span', { className: 'bnv-group-label' }, t('icon.emoji')),
          h('div', { className: 'bnv-emoji-sections' },
            ...EMOJI_SECTIONS.map(section => h('div', { key: section.en, className: 'bnv-emoji-section' },
              h('div', { className: 'bnv-emoji-section-label' },
                currentLanguage() === 'ru' ? section.ru : section.en),
              h('div', { className: 'bnv-emoji-grid' },
                ...section.items.map((emoji, index) => h('button', {
                  key: `${emoji}:${index}`,
                  type: 'button',
                  className: 'bnv-emoji-choice',
                  title: emoji,
                  'aria-label': emoji,
                  'aria-pressed': current === `emoji:${emoji}` ? 'true' : 'false',
                  onClick: () => choose(`emoji:${emoji}`),
                }, emoji))))))),
        h('div', { className: 'bnv-icon-block' },
          h('span', { className: 'bnv-group-label' }, t('icon.color.label')),
          h('div', { className: 'bnv-icon-grid' },
            ...PALETTE.map(color => h('button', {
              key: color,
              type: 'button',
              className: 'bnv-swatch',
              style: { background: color },
              title: color,
              'aria-label': color,
              'aria-pressed': itemColor === color ? 'true' : 'false',
              onClick: () => setItemColor(dialog.scope, dialog.targetId, color),
            })),
            h('input', {
              type: 'color',
              className: 'bnv-color',
              title: t('icon.color.label'),
              'aria-label': t('icon.color.label'),
              value: itemColor ?? '#c7c9d1',
              onChange: (event) => setItemColor(dialog.scope, dialog.targetId, event.target.value),
            }),
            ...(itemColor === undefined ? [] : [h('button', {
              key: 'clear-color',
              type: 'button',
              className: 'bnv-icon-choice bnv-icon-choice-danger',
              onClick: () => clearItemColor(dialog.scope, dialog.targetId),
            }, t('icon.color.clear'))]))),
        h('div', { className: 'bnv-actions' },
          h('button', { type: 'button', className: 'bnv-btn', onClick: closeDialog }, t('icon.done'))))
    }

    function countSuffix(count) {
      if (typeof count !== 'number' || count <= 0) return ''
      if (currentLanguage() === 'ru') {
        const mod10 = count % 10
        const mod100 = count % 100
        const key = mod10 === 1 && mod100 !== 11
          ? 'delete.count.one'
          : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? 'delete.count.few' : 'delete.count.many'
        return t(key, { n: count })
      }
      return t(count === 1 ? 'delete.count.one' : 'delete.count.many', { n: count })
    }

    function DeleteDialog({ dialog }) {
      const [busy, setBusy] = React.useState(false)
      const [error, setError] = React.useState(null)
      const cancelRef = React.useRef(null)
      React.useEffect(() => { cancelRef.current?.focus() }, [])
      useEscape(() => { if (!busy) closeDialog() })
      const isProject = dialog.target === 'workspace'
      const name = dialog.title || t('icon.untitled')
      const confirm = async () => {
        setBusy(true)
        setError(null)
        const outcome = await runDelete(dialog)
        if (outcome.error !== undefined) {
          setError(outcome.error)
          setBusy(false)
          return
        }
        removeIcon(dialog.target === 'workspace' ? 'project' : 'chat', dialog.id)
        clearItemColor(dialog.target === 'workspace' ? 'project' : 'chat', dialog.id)
        closeDialog()
        notify(outcome.text)
      }
      return h('div', { className: 'bnv-dialog', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('delete.aria') },
        h('h2', null, t(isProject ? 'delete.project.title' : 'delete.chat.title')),
        h('p', null, isProject
          ? t('delete.project.body', { name, count: countSuffix(dialog.count) })
          : t('delete.chat.body', { name })),
        error === null ? null : h('p', { className: 'bnv-error', role: 'alert' }, error),
        h('div', { className: 'bnv-actions' },
          h('button', { ref: cancelRef, type: 'button', className: 'bnv-btn', disabled: busy, onClick: closeDialog }, t('delete.cancel')),
          h('button', { type: 'button', className: 'bnv-btn bnv-btn-danger', disabled: busy, onClick: confirm }, busy ? t('delete.busy') : t('delete.confirm'))))
    }

    function Toast({ notice }) {
      React.useEffect(() => {
        const timer = setTimeout(() => update({ notice: null }), 5000)
        return () => clearTimeout(timer)
      }, [])
      return h('div', { className: 'bnv-toast', role: 'status' }, notice.text)
    }

    function downscale(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onerror = () => reject(new Error('read'))
        reader.onload = () => {
          const image = new Image()
          image.onerror = () => reject(new Error('decode'))
          image.onload = () => {
            const limit = 64
            const scale = Math.min(1, limit / Math.max(image.width, image.height))
            const canvas = document.createElement('canvas')
            canvas.width = Math.max(1, Math.round(image.width * scale))
            canvas.height = Math.max(1, Math.round(image.height * scale))
            const context = canvas.getContext('2d')
            if (context === null) {
              reject(new Error('canvas'))
              return
            }
            context.drawImage(image, 0, 0, canvas.width, canvas.height)
            resolve(canvas.toDataURL('image/png'))
          }
          image.src = String(reader.result)
        }
        reader.readAsDataURL(file)
      })
    }

    function workspaceSnapshot() {
      if (runtime === null) return undefined
      const workspaces = runtime.get('workspaces')
      if (workspaces === undefined || workspaces === null || workspaces.list === undefined) return undefined
      return workspaces.list.getSnapshot()
    }

    function workspaceOf(workspaceId) {
      const snapshot = workspaceSnapshot()
      if (snapshot === undefined || !Array.isArray(snapshot.items)) return undefined
      return snapshot.items.find(item => item.workspaceId === workspaceId)
    }

    async function runDelete(dialog) {
      if (runtime === null) return { error: t('delete.notActive') }
      const remote = runtime.get('remote')
      const sessions = runtime.get('sessions')
      if (remote === undefined || remote === null || sessions === undefined || sessions === null || sessions.list === undefined) {
        return { error: t('delete.offline') }
      }
      const list = sessions.list.getSnapshot()
      const receiver = list.ids.find(id => ((list.byId[id]?.retainedBy?.mainView) ?? 0) > 0)
      if (receiver === undefined) return { error: t('delete.needOpenChat') }
      if (dialog.target === 'session' && receiver === dialog.id) return { error: t('delete.openChat') }
      if (dialog.target === 'workspace') {
        const workspace = workspaceOf(dialog.id)
        if (workspace !== undefined && Array.isArray(workspace.sessionIds) && workspace.sessionIds.includes(receiver)) {
          return { error: t('delete.openProject') }
        }
      }
      const line = `/bnv-delete ${dialog.target === 'workspace' ? 'project' : 'session'} ${dialog.id} ${currentLanguage()}`
      try {
        const result = await remote.commands.execute(receiver, line, [])
        if (result === undefined || result === null || result.ok === false) {
          const message = result?.error?.message
          return { error: typeof message === 'string' && message.length > 0 ? message : t('delete.failed') }
        }
        const commandResult = result.value?.result
        if (commandResult?.kind === 'error') return { error: commandResult.text || t('delete.failed') }
        return { text: commandResult?.text || t('icon.done') }
      } catch (error) {
        return { error: String(error instanceof Error ? error.message : error) }
      }
    }

    return {
      inject: ['slots', 'remote', 'remote.commands'],
      apply(ctx) {
        runtime = ctx
        const slots = ctx.get('slots')
        if (slots === undefined || slots === null) return

        const setupLocale = (locale) => {
          if (locale === undefined || locale === null || localeService === locale) return
          localeService = locale
          try { locale.register('bnv-workspace', 'en', EN) } catch { /* already registered by an earlier generation */ }
          try { locale.register('bnv-workspace', 'ru', RU) } catch { /* already registered by an earlier generation */ }
          translate = locale.bind('bnv-workspace')
          ctx.effect(() => locale.subscribe(() => update({})), 'bnv-workspace: locale change')
          ctx.effect(() => {
            const workspaceT = locale.bind('workspace')
            const labelNode = () => {
              const header = document.querySelector('[data-sidebar-workspace-header]')
              if (header === null) return null
              const source = workspaceT('section.workspaces')
              if (typeof source !== 'string' || source.length === 0) return null
              for (const node of header.querySelectorAll('span')) {
                if (node.childElementCount === 0 && node.textContent === source) return node
              }
              return null
            }
            const applyLabel = () => {
              const label = labelNode()
              if (label === null) return
              const target = t('workspace.renamed')
              if (target !== workspaceT('section.workspaces')) label.textContent = target
            }
            const timer = setInterval(applyLabel, 300)
            applyLabel()
            return () => {
              clearInterval(timer)
              const label = labelNode()
              if (label === null) return
              if (label.textContent === t('workspace.renamed')) label.textContent = workspaceT('section.workspaces')
            }
          }, 'bnv-workspace: workspaces section label')
        }
        const localeNow = ctx.get('locale')
        if (localeNow !== undefined && localeNow !== null) setupLocale(localeNow)
        else {
          let attempts = 0
          const timer = setInterval(() => {
            const locale = ctx.get('locale')
            if (locale !== undefined && locale !== null) {
              clearInterval(timer)
              setupLocale(locale)
            } else if (++attempts >= 20) clearInterval(timer)
          }, 300)
        }

        slots.inject('sidebar.brand.name', () => {
          let disposer = null
          const sync = () => {
            const want = store.topbar === 'compact'
            if (want && disposer === null) {
              try {
                disposer = slots.register({
                  name: 'sidebar.brand.name', priority: -1,
        }, BrandCompactActions)
              } catch {
                disposer = null
              }
            } else if (!want && disposer !== null) {
              disposer()
              disposer = null
            }
          }
          listeners.add(sync)
          sync()
          return () => {
            listeners.delete(sync)
            if (disposer !== null) {
              disposer()
              disposer = null
            }
          }
        })

        slots.inject('settings.launcher', () => {
          let disposer = null
          const sync = () => {
            const want = store.topbar === 'compact'
            if (want && disposer === null) {
              try {
                disposer = slots.register({ name: 'settings.launcher', priority: -1 }, SettingsLauncherCapture)
              } catch {
                disposer = null
              }
            } else if (!want && disposer !== null) {
              disposer()
              disposer = null
            }
          }
          listeners.add(sync)
          sync()
          return () => {
            listeners.delete(sync)
            if (disposer !== null) {
              disposer()
              disposer = null
            }
          }
        })

        slots.inject('shell.overlay', () => slots.register({
          name: 'shell.overlay', id: 'bnv-overlay', order: 100,
        }, Overlay))
        slots.inject('settings.section', () => slots.register({
          name: 'settings.section', id: 'bnv-workspace-appearance', order: 35, label: () => t('settings.label'),
        }, SettingsSection))
        slots.inject('settings.section.icon', () => slots.register({
          name: 'settings.section.icon', id: 'bnv-workspace-appearance', order: 0,
        }, SectionIcon))
        slots.inject('sidebar.session.row.leading', () => slots.register({
          name: 'sidebar.session.row.leading', id: 'bnv-chat-icon', order: 10,
        }, ChatIcon))
        slots.inject('sidebar.session.action', () => slots.register({
          name: 'sidebar.session.action', id: 'bnv-compact-topbar', order: 0,
        }, NewSessionAction))
        slots.inject('sidebar.workspaces.session.menu.item', () => slots.register({
          name: 'sidebar.workspaces.session.menu.item', id: 'bnv-appearance-session', order: 850,
        }, SessionAppearanceItem))
        slots.inject('sidebar.workspaces.session.menu.item', () => slots.register({
          name: 'sidebar.workspaces.session.menu.item', id: 'bnv-delete-forever', order: 900,
        }, SessionDeleteItem))

        const setupMenus = (attempt = 0) => {
          const menus = ctx.get('contextMenus')
          if (menus === undefined || menus === null) {
            if (attempt < 20) setTimeout(() => setupMenus(attempt + 1), 250)
            return
          }
          slots.inject('contextMenu.icon', () => slots.register({
            name: 'contextMenu.icon', key: 'bnv-workspace.appearance',
          }, Gear))
          slots.inject('contextMenu.icon', () => slots.register({
            name: 'contextMenu.icon', key: 'bnv-workspace.trash',
          }, Trash))
          ctx.effect(() => menus.register({
            id: 'bnv-workspace.row-actions',
            target: 'workspace',
            order: 680,
            resolve: (target) => {
              const workspace = workspaceOf(target.workspaceId)
              return [
                {
                  id: 'bnv-appearance-workspace',
                  label: t('menu.customize'),
                  icon: { key: 'bnv-workspace.appearance' },
                  run: () => requestIcon('project', target.workspaceId, target.displayTitle),
                },
                {
                  id: 'bnv-delete-workspace',
                  label: t('menu.delete'),
                  icon: { key: 'bnv-workspace.trash' },
                  separatorBefore: true,
                  run: () => requestDelete(
                    'workspace',
                    target.workspaceId,
                    target.displayTitle,
                    workspace?.sessionIds?.length,
                  ),
                },
              ]
            },
          }), 'bnv-workspace: project menu')
        }
        setupMenus()
      },
    }
  },
})
