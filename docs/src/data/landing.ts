export type Locale = 'en' | 'ru';

const docs = {
  en: '/nightcss/getting-started/',
  ru: '/nightcss/ru/getting-started/',
};

const github = 'https://github.com/nightrunner91/nightcss';
const npm = 'https://www.npmjs.com/package/nightcss';
const cdn =
  '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/nightcss@1/dist/nightcss.min.css">';

const nativeHref = {
  en: '/nightcss/native-patterns/',
  ru: '/nightcss/ru/native-patterns/',
};

const sizeRows = [
  ['reset.css', '0.5', '0.3', '0.2', '0.3'],
  ['tokens.css', '5.3', '1.7', '1.4', '1.7'],
  ['base.css', '2.4', '0.8', '0.6', '0.8'],
  ['layout.css', '3.5', '0.9', '0.6', '0.9'],
  ['utilities.css', '158.5', '19.8', '8.7', '19.8'],
  ['nightcss.css', '170.2', '23.1', '11.2', '23.1'],
];

const tree = [
  'src/',
  '├── reset.css',
  '├── tokens/          8 files',
  '├── base/            3 files',
  '├── layout/          8 files',
  '├── utilities/      12 files + generated',
  '└── index.css',
];

const en = {
  lang: 'en',
  meta: {
    title: 'NightCSS — the CSS foundation in one file',
    description:
      'A reset, design tokens, layout primitives and utilities in 23.1 KB gzip. One stylesheet, no config, no JavaScript, no build step.',
    ogTitle: 'NightCSS — the CSS foundation in one file',
    ogDescription:
      'A reset, design tokens, layout primitives and utilities in one 23.1 KB CSS file. No config, no JavaScript, no build step.',
  },
  skip: 'Skip to content',
  nav: {
    install: 'One line',
    cascade: 'Cascade',
    tokens: 'Tokens',
    compare: 'Compare',
    native: 'Native',
    docs: 'Docs',
    github: 'GitHub',
    getStarted: 'Get started',
    theme: 'Theme',
    themeLight: 'Light',
    themeDark: 'Dark',
    themeToLight: 'Switch to light theme',
    themeToDark: 'Switch to dark theme',
    language: 'Language',
  },
  hero: {
    kicker: 'Zero-build CSS foundation',
    titleBefore: 'The CSS foundation',
    titleAccent: 'in one file.',
    lede: 'No config, no JavaScript, no build step.',
    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Select and copy',
    primary: { label: 'Get started', href: docs.en },
    secondary: { label: 'View source', href: github },
    facts: [
      { value: '23.1 KB', label: 'gzip' },
      { value: '0', label: 'dependencies' },
      { value: '6', label: 'modules' },
      { value: 'MIT', label: 'licence' },
    ],
  },
  cascade: {
    label: '/* cascade */',
    title: 'The layer under your CSS.',
    lede: 'Five layers in one file. Unlayered CSS — yours — always wins.',
    yours: { name: 'your CSS', note: 'unlayered · always wins' },
    layers: [
      {
        name: 'Utilities',
        size: '19.8 KB',
        body: 'Spacing, flex, grid, type, colour, borders, motion.',
      },
      {
        name: 'Layout',
        size: '0.9 KB',
        body: 'container, grid, stack, cluster and four more.',
      },
      {
        name: 'Base',
        size: '0.8 KB',
        body: 'Headings, links, code, tables, forms, media.',
      },
      {
        name: 'Tokens',
        size: '1.7 KB',
        body: 'Colour, type, space, radius, shadow, motion.',
      },
      {
        name: 'Reset',
        size: '0.3 KB',
        body: 'Box model, margins, media, forms.',
      },
    ],
    note: 'Themes, Sass and per-module imports are optional.',
  },
  install: {
    title: 'Same markup. Two browsers.',
    lede: 'The left pane is the browser default. The right pane is the same HTML after one import and a few lines of your own CSS.',
    methods: [
      { name: 'CDN', code: cdn },
      { name: 'npm', code: 'npm install nightcss' },
      { name: 'CSS', code: '@import "nightcss";' },
    ],
    note: 'Pin the major version on the CDN. Every path serves the same file.',
    compare: {
      title: 'The same markup, twice.',
      rawLabel: 'Browser default',
      styledLabel: 'NightCSS + your CSS',
      rawNote: 'No stylesheet',
      styledNote: 'One import, your rules',
      specimen: {
        title: 'Field notes',
        body: 'The base layer styles the elements the browser already ships: headings, links, code, forms and media.',
        link: 'Read the installation guide',
        email: 'Email',
        placeholder: 'you@example.com',
        select: 'Stylesheet',
        options: ['nightcss.css', 'tokens.css', 'utilities.css'],
        button: 'Save changes',
      },
      note: 'The right pane loads the real bundle. The left pane loads nothing.',
    },
  },
  tokens: {
    title: 'Every value is a variable.',
    lede: 'Accent, radius, density and contrast are `--nc-*` custom properties. Move a control; the specimen and the CSS beside it change at once.',
    controls: [
      { id: 'accent', label: 'Accent hue', unit: '°', min: 0, max: 360, value: 225 },
      { id: 'radius', label: 'Radius', unit: 'px', min: 0, max: 24, value: 4 },
      { id: 'density', label: 'Density', unit: 'px', min: 8, max: 28, value: 16 },
      { id: 'contrast', label: 'Contrast', unit: '', min: 0, max: 100, value: 55 },
    ],
    reset: 'Reset',
    specimen: {
      ramp: [
        { text: 'Reset', token: '--nc-text-3xl' },
        { text: 'Tokens', token: '--nc-text-xl' },
        { text: 'Base', token: '--nc-text-lg' },
        { text: 'Body copy', token: '--nc-text-base' },
        { text: 'Small print', token: '--nc-text-sm' },
      ],
      colour: 'Colour',
      radius: 'Radius',
      space: 'Space',
      field: 'Email',
      placeholder: 'you@example.com',
      button: 'Save changes',
      saved: 'Saved',
    },
    codeLabel: 'Your :root',
    copy: 'Copy tokens',
    copied: 'Copied',
    copyFailed: 'Select and copy',
    note: 'The page itself uses the same tokens. The specimen is scoped so the controls do not repaint the site.',
  },
  size: {
    title: '23.1 KB, all of it.',
    lede: 'Reset, tokens, base, layout and utilities, minified and gzipped. Import one module and the rest never ships.',
    total: '23.1',
    unit: 'KB gzip',
    secondary: '170.2 KB raw · 11.2 KB brotli',
    version: 'Current build · minified',
    chartLabel: 'Bundle by module, gzip',
    headers: ['Module', 'Raw', 'gzip', 'brotli', 'gzip bar'],
    rows: sizeRows,
    note: 'Import one module and the rest never reaches the browser. Module sizes are measured separately; the total is one concatenated file.',
    details: 'All the numbers',
    treeLabel: 'Source tree',
    tree,
  },
  compare: {
    title: 'Between a reset and a framework.',
    lede: 'NightCSS normalizes like a reset, ships tokens and layout like a framework, and leaves components to you.',
    headers: [
      'Foundation',
      'Build',
      'JavaScript',
      'Tokens',
      'Layers',
      'Container queries',
      'gzip',
    ],
    rows: [
      {
        name: 'Tailwind CSS',
        cells: ['config or CDN', '—', 'theme config', '✓', '✓', '~3–15 KB, used classes'],
      },
      {
        name: 'Bootstrap',
        cells: ['—', 'required', 'CSS variables', '—', '—', '~46 KB, CSS + JS'],
      },
      {
        name: 'Pico CSS',
        cells: ['—', 'optional', 'CSS variables', '✓', '—', '~9 KB'],
      },
      {
        name: 'Open Props',
        cells: ['—', '—', '--*', '—', '—', '~14 KB'],
      },
      {
        name: 'NightCSS',
        cells: ['—', '—', '--nc-*', '✓', '✓', '23.1 KB'],
      },
    ],
    note: 'Sizes are approximate full-bundle gzip for the latest major versions; NightCSS is measured.',
  },
  native: {
    title: 'The widgets were already there.',
    lede: 'Dialog, details, :has() and popover ship with the browser. NightCSS gives them a baseline, not a component.',
    cards: [
      {
        tag: '<dialog>',
        title: 'Dialog pattern',
        body: 'Focus, Escape and the backdrop come from the browser.',
        action: 'Open dialog',
        dialogTitle: 'Delete the draft?',
        dialogBody: 'This is a native dialog. Escape closes it and focus returns to the button.',
        keep: 'Keep it',
        remove: 'Delete',
      },
      {
        tag: '<details>',
        title: 'Details pattern',
        body: 'A summary and a disclosure. No JavaScript, no aria-expanded to maintain.',
        summary: 'What is in the reset?',
        content: 'Box-sizing, margins, media and form normalization. It is 0.3 KB gzip.',
      },
      {
        tag: ':has()',
        title: 'The :has() pattern',
        body: 'The card reacts to its own checkbox. No class toggling in script.',
        checkbox: 'Highlight this card',
        off: 'Off',
        on: 'On',
      },
      {
        tag: 'popover',
        title: 'Popover pattern',
        body: 'A popover opens above the page with one attribute. Light dismiss is built in.',
        action: 'Open menu',
        items: ['Install', 'Tokens', 'Native patterns'],
      },
    ],
    note: 'All four are in the browser. NightCSS only sets the baseline.',
    link: 'Open the native-pattern guides',
    href: nativeHref.en,
  },
  close: {
    title: 'One line, then your own CSS.',
    lede: 'Link the file, override a token, and keep writing the styles only your product needs.',
    primary: { label: 'Get started', href: docs.en },
    secondary: { label: 'View source', href: github },
    word: 'nightcss',
  },
  footer: {
    columns: [
      {
        title: 'Read',
        links: [
          { label: 'Getting started', href: docs.en },
          { label: 'Installation', href: '/nightcss/installation/' },
          { label: 'Design tokens', href: '/nightcss/tokens/' },
          { label: 'Layout primitives', href: '/nightcss/layout/' },
        ],
      },
      {
        title: 'Use',
        links: [
          { label: 'Utilities', href: '/nightcss/utilities/' },
          { label: 'Reset & base', href: '/nightcss/reset-and-base/' },
          { label: 'Theming', href: '/nightcss/theming/' },
          { label: 'Native patterns', href: nativeHref.en },
          { label: 'Sass package', href: '/nightcss/sass/' },
          { label: 'Migration', href: '/nightcss/migration/' },
        ],
      },
      {
        title: 'Source',
        links: [
          { label: 'GitHub', href: github },
          { label: 'npm', href: npm },
          { label: 'CDN', href: 'https://cdn.jsdelivr.net/npm/nightcss@1/' },
          { label: 'MIT licence', href: 'https://github.com/nightrunner91/nightcss/blob/main/LICENSE' },
        ],
      },
      {
        title: 'Projects',
        links: [
          { label: 'NightVue', href: 'https://github.com/nightrunner91/nightvue' },
          { label: 'NightPack', href: 'https://github.com/nightrunner91/nightpack' },
          { label: 'Changelog', href: 'https://github.com/nightrunner91/nightcss/blob/main/CHANGELOG.md' },
          { label: 'Русский', href: '/nightcss/ru/' },
        ],
      },
    ],
  },
};

const ru = {
  lang: 'ru',
  meta: {
    title: 'NightCSS — CSS-фундамент в одном файле',
    description:
      'Сброс, дизайн-токены, layout-примитивы и утилиты в 23,1 КБ gzip. Один файл стилей, без конфига, без JavaScript, без сборки.',
    ogTitle: 'NightCSS — CSS-фундамент в одном файле',
    ogDescription:
      'Сброс, дизайн-токены, layout-примитивы и утилиты в одном CSS-файле на 23,1 КБ. Без конфига, без JavaScript, без сборки.',
  },
  skip: 'Перейти к содержимому',
  nav: {
    install: 'Строка',
    cascade: 'Каскад',
    tokens: 'Токены',
    compare: 'Сравнение',
    native: 'Платформа',
    docs: 'Документация',
    github: 'GitHub',
    getStarted: 'Начать',
    theme: 'Тема',
    themeLight: 'Светлая',
    themeDark: 'Тёмная',
    themeToLight: 'Включить светлую тему',
    themeToDark: 'Включить тёмную тему',
    language: 'Язык',
  },
  hero: {
    kicker: 'CSS-фундамент без сборки',
    titleBefore: 'CSS-фундамент',
    titleAccent: 'в одном файле.',
    lede: 'Без конфига, без JavaScript, без сборки.',
    copy: 'Копировать',
    copied: 'Скопировано',
    copyFailed: 'Скопируйте вручную',
    primary: { label: 'Начать', href: docs.ru },
    secondary: { label: 'Исходники', href: github },
    facts: [
      { value: '23,1 КБ', label: 'gzip' },
      { value: '0', label: 'зависимостей' },
      { value: '6', label: 'модулей' },
      { value: 'MIT', label: 'лицензия' },
    ],
  },
  cascade: {
    label: '/* cascade */',
    title: 'Слой под вашим CSS.',
    lede: 'Пять слоёв в одном файле. Ваш CSS вне слоёв лежит сверху и всегда побеждает.',
    yours: { name: 'ваш CSS', note: 'вне слоёв · всегда сверху' },
    layers: [
      {
        name: 'Утилиты',
        size: '19,8 КБ',
        body: 'Отступы, flex, grid, типографика, цвет, границы.',
      },
      {
        name: 'Layout',
        size: '0,9 КБ',
        body: 'container, grid, stack, cluster и ещё четыре.',
      },
      {
        name: 'База',
        size: '0,8 КБ',
        body: 'Заголовки, ссылки, код, таблицы, формы, медиа.',
      },
      {
        name: 'Токены',
        size: '1,7 КБ',
        body: 'Цвет, типографика, отступы, радиусы, тени.',
      },
      {
        name: 'Сброс',
        size: '0,3 КБ',
        body: 'Box model, отступы, медиа, формы.',
      },
    ],
    note: 'Темы, Sass и импорт по модулям — по желанию.',
  },
  install: {
    title: 'Тот же HTML. Два браузера.',
    lede: 'Слева — то, что браузер рисует по умолчанию. Справа — тот же HTML после одного импорта и пары ваших правил.',
    methods: [
      { name: 'CDN', code: cdn },
      { name: 'npm', code: 'npm install nightcss' },
      { name: 'CSS', code: '@import "nightcss";' },
    ],
    note: 'Фиксируйте мажорную версию на CDN. Любой путь отдаёт один и тот же файл.',
    compare: {
      title: 'Одна и та же разметка, дважды.',
      rawLabel: 'Браузер по умолчанию',
      styledLabel: 'NightCSS + ваш CSS',
      rawNote: 'Без стилей',
      styledNote: 'Один импорт и ваши правила',
      specimen: {
        title: 'Заметки',
        body: 'Базовый слой оформляет элементы, которые браузер уже умеет: заголовки, ссылки, код, формы и медиа.',
        link: 'Открыть руководство по установке',
        email: 'Email',
        placeholder: 'you@example.com',
        select: 'Файл стилей',
        options: ['nightcss.css', 'tokens.css', 'utilities.css'],
        button: 'Сохранить',
      },
      note: 'Правая панель загружает настоящий бандл. Левая — ничего.',
    },
  },
  tokens: {
    title: 'Каждое значение — переменная.',
    lede: 'Акцент, радиус, плотность и контраст — кастомные свойства `--nc-*`. Двиньте ползунок: образец и CSS рядом меняются сразу.',
    controls: [
      { id: 'accent', label: 'Оттенок акцента', unit: '°', min: 0, max: 360, value: 225 },
      { id: 'radius', label: 'Радиус', unit: 'px', min: 0, max: 24, value: 4 },
      { id: 'density', label: 'Плотность', unit: 'px', min: 8, max: 28, value: 16 },
      { id: 'contrast', label: 'Контраст', unit: '', min: 0, max: 100, value: 55 },
    ],
    reset: 'Сбросить',
    specimen: {
      ramp: [
        { text: 'Сброс', token: '--nc-text-3xl' },
        { text: 'Токены', token: '--nc-text-xl' },
        { text: 'База', token: '--nc-text-lg' },
        { text: 'Текст', token: '--nc-text-base' },
        { text: 'Сноска', token: '--nc-text-sm' },
      ],
      colour: 'Цвет',
      radius: 'Радиус',
      space: 'Отступы',
      field: 'Email',
      placeholder: 'you@example.com',
      button: 'Сохранить',
      saved: 'Сохранено',
    },
    codeLabel: 'Ваш :root',
    copy: 'Копировать токены',
    copied: 'Скопировано',
    copyFailed: 'Скопируйте вручную',
    note: 'Страница использует те же токены. Образец изолирован, поэтому ползунки не перекрашивают сайт.',
  },
  size: {
    title: '23,1 КБ — и всё.',
    lede: 'Сброс, токены, база, layout и утилиты — минифицированы и сжаты. Подключите один модуль, остальное не загрузится.',
    total: '23,1',
    unit: 'КБ gzip',
    secondary: '170,6 КБ raw · 11,2 КБ brotli',
    version: 'v1.0.0 · минифицировано',
    chartLabel: 'Бандл по модулям, gzip',
    headers: ['Модуль', 'Raw', 'gzip', 'brotli', 'gzip'],
    rows: sizeRows,
    note: 'Импортируйте один модуль — остальное не попадёт в браузер. Размеры модулей измерены отдельно; итог — один склеенный файл.',
    details: 'Все цифры',
    treeLabel: 'Дерево исходников',
    tree,
  },
  compare: {
    title: 'Между сбросом и фреймворком.',
    lede: 'NightCSS нормализует как сброс, даёт токены и layout как фреймворк, а компоненты оставляет вам.',
    headers: [
      'Фундамент',
      'Сборка',
      'JavaScript',
      'Токены',
      'Слои',
      'Container queries',
      'gzip',
    ],
    rows: [
      {
        name: 'Tailwind CSS',
        cells: ['конфиг или CDN', '—', 'тема в конфиге', '✓', '✓', '~3–15 КБ, используемые классы'],
      },
      {
        name: 'Bootstrap',
        cells: ['—', 'обязательна', 'CSS-переменные', '—', '—', '~46 КБ, CSS + JS'],
      },
      {
        name: 'Pico CSS',
        cells: ['—', 'опционально', 'CSS-переменные', '✓', '—', '~9 КБ'],
      },
      {
        name: 'Open Props',
        cells: ['—', '—', '--*', '—', '—', '~14 КБ'],
      },
      {
        name: 'NightCSS',
        cells: ['—', '—', '--nc-*', '✓', '✓', '23,1 КБ'],
      },
    ],
    note: 'Размеры — примерный полный бандл в gzip для последних мажорных версий; NightCSS измерен.',
  },
  native: {
    title: 'Виджеты уже были в браузере.',
    lede: 'Dialog, details, :has() и popover есть в браузере. NightCSS задаёт им базу, а не компонент.',
    cards: [
      {
        tag: '<dialog>',
        title: 'Паттерн dialog',
        body: 'Фокус, Escape и подложка — от браузера.',
        action: 'Открыть окно',
        dialogTitle: 'Удалить черновик?',
        dialogBody: 'Это нативный dialog. Escape закрывает его, фокус возвращается на кнопку.',
        keep: 'Оставить',
        remove: 'Удалить',
      },
      {
        tag: '<details>',
        title: 'Паттерн details',
        body: 'Summary и раскрытие. Без JavaScript и без ручного aria-expanded.',
        summary: 'Что входит в сброс?',
        content: 'Box-sizing, отступы, медиа и нормализация форм. Это 0,3 КБ gzip.',
      },
      {
        tag: ':has()',
        title: 'Паттерн :has()',
        body: 'Карточка реагирует на свой чекбокс. Без переключения классов в скрипте.',
        checkbox: 'Подсветить карточку',
        off: 'Выкл',
        on: 'Вкл',
      },
      {
        tag: 'popover',
        title: 'Паттерн popover',
        body: 'Popover открывается над страницей одним атрибутом. Закрытие по клику снаружи уже встроено.',
        action: 'Открыть меню',
        items: ['Установка', 'Токены', 'Паттерны'],
      },
    ],
    note: 'Все четыре — в браузере. NightCSS задаёт только базу.',
    link: 'Открыть гайды по нативным паттернам',
    href: nativeHref.ru,
  },
  close: {
    title: 'Одна строка, дальше ваш CSS.',
    lede: 'Подключите файл, переопределите токен и пишите только те стили, которые нужны продукту.',
    primary: { label: 'Начать', href: docs.ru },
    secondary: { label: 'Исходники', href: github },
    word: 'nightcss',
  },
  footer: {
    columns: [
      {
        title: 'Читать',
        links: [
          { label: 'С чего начать', href: docs.ru },
          { label: 'Установка', href: '/nightcss/ru/installation/' },
          { label: 'Дизайн-токены', href: '/nightcss/ru/tokens/' },
          { label: 'Layout-примитивы', href: '/nightcss/ru/layout/' },
        ],
      },
      {
        title: 'Использовать',
        links: [
          { label: 'Утилиты', href: '/nightcss/ru/utilities/' },
          { label: 'Сброс и база', href: '/nightcss/ru/reset-and-base/' },
          { label: 'Темы', href: '/nightcss/ru/theming/' },
          { label: 'Нативные паттерны', href: nativeHref.ru },
          { label: 'Sass-пакет', href: '/nightcss/ru/sass/' },
          { label: 'Миграция', href: '/nightcss/ru/migration/' },
        ],
      },
      {
        title: 'Исходники',
        links: [
          { label: 'GitHub', href: github },
          { label: 'npm', href: npm },
          { label: 'CDN', href: 'https://cdn.jsdelivr.net/npm/nightcss@1/' },
          { label: 'Лицензия MIT', href: 'https://github.com/nightrunner91/nightcss/blob/main/LICENSE' },
        ],
      },
      {
        title: 'Проекты',
        links: [
          { label: 'NightVue', href: 'https://github.com/nightrunner91/nightvue' },
          { label: 'NightPack', href: 'https://github.com/nightrunner91/nightpack' },
          { label: 'Changelog', href: 'https://github.com/nightrunner91/nightcss/blob/main/CHANGELOG.md' },
          { label: 'English', href: '/nightcss/' },
        ],
      },
    ],
  },
};

export const landing = { en, ru } as const;
export type LandingContent = typeof en;
