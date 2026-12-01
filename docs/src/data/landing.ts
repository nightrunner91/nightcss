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
  ['tokens.css', '2.8', '1.0', '0.9', '1.0'],
  ['base.css', '2.4', '0.8', '0.6', '0.8'],
  ['layout.css', '3.5', '0.9', '0.6', '0.9'],
  ['utilities.css', '17.9', '2.8', '2.0', '2.8'],
  ['nightcss.css', '27.1', '5.3', '4.0', '5.3'],
];

const tree = [
  'src/',
  '├── reset.css',
  '├── tokens/          8 files',
  '├── base/            3 files',
  '├── layout/          8 files',
  '├── utilities/      13 files',
  '└── index.css',
];

const en = {
  lang: 'en',
  meta: {
    title: 'NightCSS — the CSS foundation in one file',
    description:
      'A reset, design tokens, layout primitives and utilities in 5.3 KB gzip. One stylesheet, no config, no JavaScript, no build step.',
    ogTitle: 'NightCSS — the CSS foundation in one file',
    ogDescription:
      'A reset, design tokens, layout primitives and utilities in one 5.3 KB CSS file. No config, no JavaScript, no build step.',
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
    lede: 'A reset, design tokens, layout primitives and utilities in 5.3 KB gzip. No config, no JavaScript, no build step.',
    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Select and copy',
    primary: { label: 'Get started', href: docs.en },
    secondary: { label: 'View source', href: github },
    facts: [
      { value: '5.3 KB', label: 'gzip' },
      { value: '0', label: 'dependencies' },
      { value: '6', label: 'modules' },
      { value: 'MIT', label: 'licence' },
    ],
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
  cascade: {
    title: 'The cascade has a fixed order.',
    lede: 'Five layers load in a fixed order. Your own unlayered CSS sits above all of them, so the last word is always yours.',
    steps: [
      {
        title: 'CSS reset layer',
        body: 'Box-sizing, margins and media defaults start from zero. Nothing inherits a surprise.',
        plate: {
          label: 'Plate 01 / reset',
          raw: 'Browser box',
          clean: 'nightcss.reset',
          rawMeta: 'margin 8px · content-box',
          cleanMeta: 'margin 0 · border-box',
        },
      },
      {
        title: 'CSS token layer',
        body: 'Colour, type, space and radius become custom properties. Change a value once; every rule reads it.',
        plate: {
          label: 'Plate 02 / tokens',
          tokens: [
            ['--nc-accent', '#2456d6'],
            ['--nc-text', '#26251e'],
            ['--nc-space-4', '16px'],
            ['--nc-radius-md', '4px'],
            ['--nc-text-base', '17px'],
            ['--nc-leading-normal', '1.5'],
          ],
        },
      },
      {
        title: 'Layer order',
        body: 'Reset, tokens, base, layout, utilities. One fixed order, no !important in the bundle.',
        plate: {
          label: 'Plate 03 / layers',
          yours: 'your CSS — unlayered',
          wins: 'wins',
          rows: [
            ['nightcss.utilities', 'spacing, flex, type, colour'],
            ['nightcss.layout', 'container, grid, stack, cluster'],
            ['nightcss.base', 'elements, forms, media'],
            ['nightcss.tokens', 'custom properties'],
            ['nightcss.reset', 'box-sizing, margins, media'],
          ],
        },
      },
      {
        title: 'Your CSS',
        body: 'Your CSS sits outside every layer. The same selector wins, and the last word is yours.',
        plate: {
          label: 'Plate 04 / yours',
          base: 'base layer',
          yours: 'your CSS',
          code: '.sample a { color: var(--nc-text); }',
          note: 'Same selector. No !important.',
        },
      },
    ],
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
      body: 'The board reads the tokens on the left. Nothing is rebuilt.',
      email: 'Email',
      placeholder: 'you@example.com',
      button: 'Save changes',
      saved: 'Saved',
      chips: ['light-dark()', 'oklch()', 'clamp()'],
      stats: [
        { value: '5.3 KB', label: 'gzip' },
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
    total: '5.3',
    unit: 'KB gzip',
    secondary: '27.1 KB raw · 4.0 KB brotli',
    version: 'v1.0.0 · minified',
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
        cells: ['—', '—', '--nc-*', '✓', '✓', '5.3 KB'],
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
    installLabel: 'Install and first override',
    code: '@import "nightcss";\n:root { --nc-accent: oklch(52% 0.19 264); }',
    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Select and copy',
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
      'Сброс, дизайн-токены, layout-примитивы и утилиты в 5,3 КБ gzip. Один файл стилей, без конфига, без JavaScript, без сборки.',
    ogTitle: 'NightCSS — CSS-фундамент в одном файле',
    ogDescription:
      'Сброс, дизайн-токены, layout-примитивы и утилиты в одном CSS-файле на 5,3 КБ. Без конфига, без JavaScript, без сборки.',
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
    lede: 'Сброс, дизайн-токены, layout-примитивы и утилиты в 5,3 КБ gzip. Без конфига, без JavaScript, без сборки.',
    copy: 'Копировать',
    copied: 'Скопировано',
    copyFailed: 'Скопируйте вручную',
    primary: { label: 'Начать', href: docs.ru },
    secondary: { label: 'Исходники', href: github },
    facts: [
      { value: '5,3 КБ', label: 'gzip' },
      { value: '0', label: 'зависимостей' },
      { value: '6', label: 'модулей' },
      { value: 'MIT', label: 'лицензия' },
    ],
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
  cascade: {
    title: 'У каскада фиксированный порядок.',
    lede: 'Пять слоёв загружаются в фиксированном порядке. Ваш CSS вне слоёв стоит выше всех, поэтому последнее слово всегда за вами.',
    steps: [
      {
        title: 'Слой CSS reset',
        body: 'Box-sizing, отступы и медиа начинаются с нуля. Ничего не наследует сюрприз.',
        plate: {
          label: 'Пластина 01 / сброс',
          raw: 'Блок браузера',
          clean: 'nightcss.reset',
          rawMeta: 'margin 8px · content-box',
          cleanMeta: 'margin 0 · border-box',
        },
      },
      {
        title: 'Слой CSS-токенов',
        body: 'Цвет, типографика, отступы и радиусы становятся кастомными свойствами. Поменяйте значение один раз — его прочитает каждое правило.',
        plate: {
          label: 'Пластина 02 / токены',
          tokens: [
            ['--nc-accent', '#2456d6'],
            ['--nc-text', '#26251e'],
            ['--nc-space-4', '16px'],
            ['--nc-radius-md', '4px'],
            ['--nc-text-base', '17px'],
            ['--nc-leading-normal', '1.5'],
          ],
        },
      },
      {
        title: 'Порядок слоёв',
        body: 'Reset, tokens, base, layout, utilities. Один фиксированный порядок, ни одного !important в бандле.',
        plate: {
          label: 'Пластина 03 / слои',
          yours: 'ваш CSS — вне слоёв',
          wins: 'побеждает',
          rows: [
            ['nightcss.utilities', 'отступы, flex, типографика, цвет'],
            ['nightcss.layout', 'container, grid, stack, cluster'],
            ['nightcss.base', 'элементы, формы, медиа'],
            ['nightcss.tokens', 'кастомные свойства'],
            ['nightcss.reset', 'box-sizing, отступы, медиа'],
          ],
        },
      },
      {
        title: 'Ваш CSS',
        body: 'Ваш CSS стоит вне слоёв. Тот же селектор побеждает, и последнее слово за вами.',
        plate: {
          label: 'Пластина 04 / ваш CSS',
          base: 'базовый слой',
          yours: 'ваш CSS',
          code: '.sample a { color: var(--nc-text); }',
          note: 'Тот же селектор. Без !important.',
        },
      },
    ],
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
      body: 'Доска читает токены слева. Ничего не пересобирается.',
      email: 'Email',
      placeholder: 'you@example.com',
      button: 'Сохранить',
      saved: 'Сохранено',
      chips: ['light-dark()', 'oklch()', 'clamp()'],
      stats: [
        { value: '5,3 КБ', label: 'gzip' },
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
    total: '5,3',
    unit: 'КБ gzip',
    secondary: '27,1 КБ raw · 4,0 КБ brotli',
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
        cells: ['—', '—', '--nc-*', '✓', '✓', '5,3 КБ'],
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
    installLabel: 'Установка и первое переопределение',
    code: '@import "nightcss";\n:root { --nc-accent: oklch(52% 0.19 264); }',
    copy: 'Копировать',
    copied: 'Скопировано',
    copyFailed: 'Скопируйте вручную',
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
