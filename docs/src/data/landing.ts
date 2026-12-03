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
    themeDark: 'Switch to the night edition',
    themeLight: 'Switch to the day edition',
    languageHref: '/nightcss/ru/',
    languageLabel: 'RU',
    languageTitle: 'По-русски',
  },
  hero: {
    kicker: 'Zero-build CSS foundation',
    titleBefore: 'The CSS foundation',
    titleAccent: 'in one file.',
    lede: 'A reset, design tokens, layout primitives and utilities in 23.1 KB gzip. No config, no JavaScript, no build step.',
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
  about: {
    kicker: 'What it is',
    title: 'The layer under your CSS.',
    lede: 'NightCSS is the CSS you would otherwise write before the first component: a modern reset, design tokens, sensible defaults for native HTML, layout primitives and utilities. No components, no JavaScript, no build.',
    points: [
      {
        tag: 'Zero build',
        title: 'One link installs it.',
        body: 'No bundler, no PostCSS chain, no config file. The browser receives one CSS file.',
      },
      {
        tag: 'Cascade',
        title: 'Your CSS always wins.',
        body: 'Everything sits in `@layer`, so your unlayered rules beat the baseline without `!important`.',
      },
      {
        tag: 'Tokens',
        title: 'Theme it at runtime.',
        body: 'Every scale is a `--nc-*` property. Change one value and the page follows, with no rebuild.',
      },
    ],
    sheet: {
      label: 'Inside the file',
      file: 'nightcss.css',
      size: '23.1 KB gzip',
      order:
        '@layer nightcss.reset, nightcss.tokens, nightcss.base, nightcss.layout, nightcss.utilities;',
      yours: { name: 'your CSS', note: 'unlayered · always wins' },
      layers: [
        {
          name: 'Reset',
          size: '0.3 KB',
          body: 'Box model, margins, media and form normalization.',
        },
        {
          name: 'Tokens',
          size: '1.7 KB',
          body: 'Colour, type, space, radius, shadow, motion and z-index as `--nc-*` properties.',
        },
        {
          name: 'Base',
          size: '0.8 KB',
          body: 'Headings, links, code, tables, forms and media, styled once.',
        },
        {
          name: 'Layout',
          size: '0.9 KB',
          body: 'container, grid, stack, cluster, sidebar, switcher, cover, frame.',
        },
        {
          name: 'Utilities',
          size: '19.8 KB',
          body: 'Spacing, display, flex, grid, type, colour, borders, shadows and breakpoints.',
        },
      ],
      note: 'Optional: light and dark themes, the Sass subpackage, and imports per module.',
    },
  },
  install: {
    title: 'One line of CSS.',
    lede: 'Link the file over CDN, install it from npm, or import it in CSS. The same file, the same result.',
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
      styledNote: 'One import, your own rules',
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
    title: 'CSS tokens.',
    lede: 'Every colour, space and radius is a --nc-* custom property. Move a control; the specimen re-renders at runtime.',
    controls: [
      { id: 'accent', label: 'Accent hue', unit: '°', min: 0, max: 360, value: 225 },
      { id: 'radius', label: 'Radius', unit: 'px', min: 0, max: 24, value: 4 },
      { id: 'density', label: 'Density', unit: 'px', min: 8, max: 28, value: 16 },
      { id: 'contrast', label: 'Contrast', unit: '', min: 0, max: 100, value: 55 },
    ],
    reset: 'Reset',
    board: {
      label: 'Specimen / live',
      title: 'NightCSS in action',
      body: 'The board reads the tokens on the right. Nothing is rebuilt.',
      email: 'Email',
      placeholder: 'you@example.com',
      button: 'Save changes',
      saved: 'Saved',
      chips: ['light-dark()', 'oklch()', 'clamp()'],
      stats: [
        { value: '23.1 KB', label: 'gzip' },
        { value: '0', label: 'runtime' },
      ],
    },
    codeLabel: 'Your :root',
    copy: 'Copy tokens',
    copied: 'Copied',
    copyFailed: 'Select and copy',
    note: 'The page itself uses the same tokens. The specimen is scoped so the controls do not repaint the site.',
  },
  size: {
    title: 'The build, measured.',
    lede: 'The 1.0.0 build, minified. Raw, gzip and brotli, in kilobytes.',
    total: '23.1',
    unit: 'KB gzip',
    secondary: '170.6 KB raw · 11.2 KB brotli',
    version: 'Current build · minified',
    headers: ['Module', 'Raw', 'gzip', 'brotli', 'gzip bar'],
    rows: sizeRows,
    note: 'Import one module and the rest never reaches the browser.',
    treeLabel: 'Source tree',
    tree,
  },
  compare: {
    title: 'Compare the facts.',
    lede: 'NightCSS sits between a bare reset and a full framework. Here is how it lines up.',
    headers: [
      'Foundation',
      'Build step',
      'JavaScript',
      'Design tokens',
      'Cascade layers',
      'Container queries',
      'Bundle (gzip)',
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
    title: 'Native HTML, no components.',
    lede: 'NightCSS styles the elements the browser already ships. These four patterns replace a widget library.',
    cards: [
      {
        tag: '<dialog>',
        title: 'Dialog pattern',
        body: 'A real dialog opened with showModal(). Focus, Escape and the backdrop come from the browser.',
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
          { label: 'Native patterns', href: nativeHref.en },
          { label: 'Theming', href: '/nightcss/theming/' },
          { label: 'Sass package', href: '/nightcss/sass/' },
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
    legal: 'MIT · v1.0.0',
    source: 'Source on GitHub',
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
    themeDark: 'Ночная версия',
    themeLight: 'Дневная версия',
    languageHref: '/nightcss/',
    languageLabel: 'EN',
    languageTitle: 'In English',
  },
  hero: {
    kicker: 'CSS-фундамент без сборки',
    titleBefore: 'CSS-фундамент',
    titleAccent: 'в одном файле.',
    lede: 'Сброс, дизайн-токены, layout-примитивы и утилиты в 23,1 КБ gzip. Без конфига, без JavaScript, без сборки.',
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
  about: {
    kicker: 'Что это',
    title: 'Слой под вашим CSS.',
    lede: 'NightCSS — это CSS, который обычно пишешь до первого компонента: современный сброс, дизайн-токены, разумные умолчания для нативного HTML, layout-примитивы и утилиты. Без компонентов, JavaScript и сборки.',
    points: [
      {
        tag: 'Без сборки',
        title: 'Установка — одна ссылка.',
        body: 'Без бандлера, PostCSS и конфига. Браузер получает один CSS-файл.',
      },
      {
        tag: 'Каскад',
        title: 'Ваш CSS всегда сверху.',
        body: 'Всё лежит в `@layer`, поэтому ваши неслоёные правила побеждают без `!important`.',
      },
      {
        tag: 'Токены',
        title: 'Тема в рантайме.',
        body: 'Каждый масштаб — свойство `--nc-*`. Меняете одно значение, и страница следует за ним без пересборки.',
      },
    ],
    sheet: {
      label: 'Внутри файла',
      file: 'nightcss.css',
      size: '23,1 КБ gzip',
      order:
        '@layer nightcss.reset, nightcss.tokens, nightcss.base, nightcss.layout, nightcss.utilities;',
      yours: { name: 'ваш CSS', note: 'вне слоёв · всегда сверху' },
      layers: [
        {
          name: 'Сброс',
          size: '0,3 КБ',
          body: 'Box model, отступы, медиа и нормализация форм.',
        },
        {
          name: 'Токены',
          size: '1,7 КБ',
          body: 'Цвет, типографика, отступы, радиусы, тени, движение и z-index как свойства `--nc-*`.',
        },
        {
          name: 'База',
          size: '0,8 КБ',
          body: 'Заголовки, ссылки, код, таблицы, формы и медиа с разумными умолчаниями.',
        },
        {
          name: 'Layout',
          size: '0,9 КБ',
          body: 'container, grid, stack, cluster, sidebar, switcher, cover, frame.',
        },
        {
          name: 'Утилиты',
          size: '19,8 КБ',
          body: 'Отступы, display, flex, grid, типографика, цвет, границы, тени и брейкпоинты.',
        },
      ],
      note: 'Опционально: светлая и тёмная темы, Sass-подпакет и импорт по модулям.',
    },
  },
  install: {
    title: 'Одна строка CSS.',
    lede: 'Подключите файл через CDN, поставьте из npm или импортируйте в CSS. Тот же файл, тот же результат.',
    methods: [
      { name: 'CDN', code: cdn },
      { name: 'npm', code: 'npm install nightcss' },
      { name: 'CSS', code: '@import "nightcss";' },
    ],
    note: 'На CDN фиксируйте мажорную версию. По любому пути отдаётся один и тот же файл.',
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
    title: 'CSS-токены.',
    lede: 'Каждый цвет, отступ и радиус — это кастомное свойство --nc-*. Двигайте контрол; образец перерисовывается на лету.',
    controls: [
      { id: 'accent', label: 'Оттенок акцента', unit: '°', min: 0, max: 360, value: 225 },
      { id: 'radius', label: 'Радиус', unit: 'px', min: 0, max: 24, value: 4 },
      { id: 'density', label: 'Плотность', unit: 'px', min: 8, max: 28, value: 16 },
      { id: 'contrast', label: 'Контраст', unit: '', min: 0, max: 100, value: 55 },
    ],
    reset: 'Сбросить',
    board: {
      label: 'Образец / вживую',
      title: 'NightCSS в работе',
      body: 'Доска читает токены справа. Ничего не пересобирается.',
      email: 'Email',
      placeholder: 'you@example.com',
      button: 'Сохранить',
      saved: 'Сохранено',
      chips: ['light-dark()', 'oklch()', 'clamp()'],
      stats: [
        { value: '23,1 КБ', label: 'gzip' },
        { value: '0', label: 'рантайм' },
      ],
    },
    codeLabel: 'Ваш :root',
    copy: 'Копировать токены',
    copied: 'Скопировано',
    copyFailed: 'Скопируйте вручную',
    note: 'Страница использует те же токены. Образец изолирован, чтобы контролы не перекрашивали сайт.',
  },
  size: {
    title: 'Сборка, измеренная.',
    lede: 'Сборка 1.0.0 после минификации. Raw, gzip и brotli, в килобайтах.',
    total: '23,1',
    unit: 'КБ gzip',
    secondary: '170,6 КБ raw · 11,2 КБ brotli',
    version: 'v1.0.0 · минифицировано',
    headers: ['Модуль', 'Raw', 'gzip', 'brotli', 'gzip'],
    rows: sizeRows,
    note: 'Импортируйте один модуль — остальное не попадёт в браузер.',
    treeLabel: 'Дерево исходников',
    tree,
  },
  compare: {
    title: 'Сравним факты.',
    lede: 'NightCSS стоит между голым сбросом и полноценным фреймворком. Вот как он выглядит рядом с другими.',
    headers: [
      'Фундамент',
      'Сборка',
      'JavaScript',
      'Дизайн-токены',
      'Каскадные слои',
      'Container queries',
      'Бандл (gzip)',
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
    title: 'Нативный HTML, без компонентов.',
    lede: 'NightCSS оформляет элементы, которые уже есть в браузере. Эти четыре паттерна заменяют библиотеку виджетов.',
    cards: [
      {
        tag: '<dialog>',
        title: 'Паттерн dialog',
        body: 'Настоящий dialog, открытый через showModal(). Фокус, Escape и подложка — от браузера.',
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
          { label: 'Нативные паттерны', href: nativeHref.ru },
          { label: 'Темы', href: '/nightcss/ru/theming/' },
          { label: 'Sass-пакет', href: '/nightcss/ru/sass/' },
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
    legal: 'MIT · v1.0.0',
    source: 'Исходники на GitHub',
  },
};

export const landing = { en, ru } as const;
export type LandingContent = typeof en;
