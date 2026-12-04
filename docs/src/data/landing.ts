export type Locale = 'en' | 'ru';

const docs = {
  en: '/getting-started/',
  ru: '/ru/getting-started/',
};

const agents = {
  en: '/agents/',
  ru: '/ru/agents/',
};

const github = 'https://github.com/nightrunner91/nightcss';
const npm = 'https://www.npmjs.com/package/nightcss';

const nativeHref = {
  en: '/native-patterns/',
  ru: '/ru/native-patterns/',
};

const sizeRows = [
  ['reset.css', '0.5', '0.3', '0.2', '0.3'],
  ['tokens.css', '5.3', '1.7', '1.4', '1.7'],
  ['base.css', '2.4', '0.8', '0.6', '0.8'],
  ['layout.css', '3.5', '0.9', '0.6', '0.9'],
  ['utilities.css', '73.3', '9.7', '5.9', '9.7'],
  ['nightcss.css', '84.9', '13.0', '8.3', '13.0'],
];

const tree = [
  'src/',
  '├── reset.css',
  '├── tokens/          8 files',
  '├── base/            3 files',
  '├── layout/          8 files',
  '├── utilities/      12 files + generated',
  '├── core.css',
  '├── full.css',
  '└── index.css',
];

const en = {
  lang: 'en',
  meta: {
    title: 'NightCSS — the CSS foundation for agent-built pages',
    description:
      'Clean CSS, even when an agent writes it. Tokens, reset, layout primitives and utilities in 13.0 KB gzip, plus a contract and a checker.',
    ogTitle: 'NightCSS — the CSS foundation for agent-built pages',
    ogDescription:
      'Clean CSS, even when an agent writes it. One 13.0 KB stylesheet, a contract agents can follow, and nightcss-check.',
  },
  skip: 'Skip to content',
  nav: {
    install: 'One line',
    cascade: 'Cascade',
    tokens: 'Tokens',
    compare: 'Compare',
    native: 'Native',
    agents: 'Agents',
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
    kicker: 'Agent-native CSS foundation',
    titleBefore: 'The CSS foundation',
    titleAccent: 'for agent-built pages.',
    lede: 'Clean CSS, even when an agent writes it. One stylesheet, no config, no build step.',
    primary: { label: 'Get started', href: docs.en },
    secondary: { label: 'For AI agents', href: agents.en },
    facts: [
      { value: '13.0 KB', label: 'gzip' },
      { value: '0', label: 'dependencies' },
      { value: '6', label: 'modules' },
      { value: 'MIT', label: 'licence' },
    ],
  },
  why: {
    title: 'Why now',
    kicker: 'The state of agent CSS',
    facts: [
      {
        value: '84%',
        label: 'use or plan to use AI tools',
        source: 'Stack Overflow 2025',
        href: 'https://survey.stackoverflow.co/2025/ai',
      },
      {
        value: '66%',
        label: 'get code that is almost right',
        source: 'Stack Overflow 2025',
        href: 'https://survey.stackoverflow.co/2025/ai',
      },
      {
        value: '60k+',
        label: 'projects ship an AGENTS.md',
        source: 'agents.md',
        href: 'https://agents.md/',
      },
    ],
    conclusionBefore: 'Agent rules are prose.',
    conclusionAfter: 'NightCSS is a check.',
    note: 'The semantic-minimal framework everyone recommended is archived. The slot is open.',
  },
  agent: {
    kicker: 'Agent workflow',
    title: 'A contract the build can enforce.',
    lede: 'The skill tells an agent what good looks like. The checker makes sure it happened.',
    terminalLabel: 'nightcss-check',
    terminal: [
      '$ npx nightcss-check',
      '',
      'src/styles/card.css',
      '  4:23  error  Raw colour `#f4f4f2` outside a token file.  (raw-color)',
      '  7:5   error  `!important` is never needed.  (important)',
      '  5:5   warn   `padding` is out of order.  (property-order)',
      '',
      '2 errors, 1 warning',
    ],
    before: {
      label: 'Before',
      code: `.card {
  background-color: #f4f4f2;
  padding: 13px;
  color: #26251e !important;
}`,
    },
    after: {
      label: 'After',
      code: `.card {
  padding: var(--nc-space-3);
  background: var(--nc-surface-raised);
  color: var(--nc-text);
}`,
    },
    caption:
      'Same page. The values moved into tokens, the override is gone, and the layer order does its job.',
    link: 'Read the agent guide',
    href: agents.en,
  },
  cascade: {
    title: 'The layer under your CSS.',
    lede: 'Five layers in one file. Unlayered CSS — yours — always wins.',
    yours: { name: 'your CSS', note: 'unlayered · always wins' },
    layers: [
      {
        name: 'Utilities',
        size: '9.7 KB',
        body: 'Spacing, flex, grid, type, colour, borders, motion.',
        icon: 'squares-four',
      },
      {
        name: 'Layout',
        size: '0.9 KB',
        body: 'container, grid, stack, cluster and four more.',
        icon: 'layout',
      },
      {
        name: 'Base',
        size: '0.8 KB',
        body: 'Headings, links, code, tables, forms, media.',
        icon: 'text-aa',
      },
      {
        name: 'Tokens',
        size: '1.7 KB',
        body: 'Colour, type, space, radius, shadow, motion.',
        icon: 'palette',
      },
      {
        name: 'Reset',
        size: '0.3 KB',
        body: 'Box model, margins, media, forms.',
        icon: 'arrow-counter-clockwise',
      },
    ],
  },
  install: {
    title: 'Same markup. Two browsers.',
    lede: 'The left side is the browser default. The right side is the same HTML after one import and a few lines of your own CSS.',
    compare: {
      title: 'The same markup, twice.',
      rawLabel: 'Browser default',
      styledLabel: 'NightCSS + your CSS',
      rawNote: 'No stylesheet',
      styledNote: 'One import, your rules',
      dividerLabel: 'Comparison position',
      dividerHint:
        'Drag the divider, or focus it and use the arrow keys, to compare the two renderings.',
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
    },
  },
  tokens: {
    title: 'Every value is a variable.',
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
    link: 'Read the design token reference',
    href: '/tokens/',
  },
  size: {
    title: 'The bundle, module by module.',
    total: '13.0',
    unit: 'KB gzip',
    chartLabel: 'Bundle by module, gzip',
    headers: ['Module', 'Raw', 'gzip', 'brotli', 'gzip bar'],
    rows: sizeRows,
    note: 'Import one module and the rest never reaches the browser.',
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
        cells: ['—', '—', '--nc-*', '✓', '✓', '13.0 KB'],
      },
    ],
    note: 'Sizes are approximate gzip for the latest major versions; NightCSS is measured for its lean default (the full bundle is 23.1 KB).',
    link: 'Read the installation guide',
    href: '/installation/',
  },
  native: {
    title: 'The widgets were already there.',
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
  showcase: {
    kicker: 'Showcase',
    title: 'Built with an agent. Reviewed by a person.',
    lede: 'Real pages only. When the first projects ship, they land here with the before/after and the check output.',
    status: 'Reserved',
    slots: [
      {
        title: 'SaaS product page',
        body: 'A landing page built from a brief, the skill, and the checker.',
      },
      {
        title: 'Local service',
        body: 'A small business site with hours, a form, and a map.',
      },
      {
        title: 'Personal portfolio',
        body: 'A one-page portfolio with a case study and a contact link.',
      },
    ],
    note: 'No invented logos, numbers, or testimonials. The first real projects are coming.',
    link: 'Build one with NightCSS',
    href: agents.en,
  },
  close: {
    title: 'One line, then your own CSS.',
    lede: 'Link the file, override a token, and let the agent write the rest. The check keeps it clean.',
    primary: { label: 'Get started', href: docs.en },
    secondary: { label: 'For AI agents', href: agents.en },
    word: 'nightcss',
  },
  footer: {
    columns: [
      {
        title: 'Read',
        links: [
          { label: 'Getting started', href: docs.en },
          { label: 'For AI agents', href: agents.en },
          { label: 'Installation', href: '/installation/' },
          { label: 'Design tokens', href: '/tokens/' },
          { label: 'Layout primitives', href: '/layout/' },
        ],
      },
      {
        title: 'Use',
        links: [
          { label: 'Utilities', href: '/utilities/' },
          { label: 'Reset & base', href: '/reset-and-base/' },
          { label: 'Theming', href: '/theming/' },
          { label: 'Native patterns', href: nativeHref.en },
          { label: 'Sass package', href: '/sass/' },
          { label: 'Migration', href: '/migration/' },
        ],
      },
      {
        title: 'Source',
        links: [
          { label: 'GitHub', href: github },
          { label: 'npm', href: npm },
          { label: 'CDN', href: 'https://cdn.jsdelivr.net/npm/nightcss@2/' },
          { label: 'MIT licence', href: 'https://github.com/nightrunner91/nightcss/blob/main/LICENSE' },
        ],
      },
      {
        title: 'Projects',
        links: [
          { label: 'NightVue', href: 'https://github.com/nightrunner91/nightvue' },
          { label: 'NightPack', href: 'https://github.com/nightrunner91/nightpack' },
          { label: 'Changelog', href: 'https://github.com/nightrunner91/nightcss/blob/main/CHANGELOG.md' },
          { label: 'Русский', href: '/ru/' },
        ],
      },
    ],
  },
};

const ru = {
  lang: 'ru',
  meta: {
    title: 'NightCSS — CSS-фундамент для страниц, которые собирают агенты',
    description:
      'Чистый CSS, даже когда его пишет агент. Токены, сброс, layout-примитивы и утилиты в 13,0 КБ gzip, плюс контракт и проверка.',
    ogTitle: 'NightCSS — CSS-фундамент для страниц, которые собирают агенты',
    ogDescription:
      'Чистый CSS, даже когда его пишет агент. Один файл на 13,0 КБ, контракт для агентов и nightcss-check.',
  },
  skip: 'Перейти к содержимому',
  nav: {
    install: 'Строка',
    cascade: 'Каскад',
    tokens: 'Токены',
    compare: 'Сравнение',
    native: 'Платформа',
    agents: 'Агенты',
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
    kicker: 'CSS-фундамент для агентов',
    titleBefore: 'CSS-фундамент',
    titleAccent: 'для страниц, которые собирают агенты.',
    lede: 'Чистый CSS, даже когда его пишет агент. Один файл, без конфига, без сборки.',
    primary: { label: 'Начать', href: docs.ru },
    secondary: { label: 'Для AI-агентов', href: agents.ru },
    facts: [
      { value: '13,0 КБ', label: 'gzip' },
      { value: '0', label: 'зависимостей' },
      { value: '6', label: 'модулей' },
      { value: 'MIT', label: 'лицензия' },
    ],
  },
  why: {
    title: 'Почему сейчас',
    kicker: 'Состояние агентского CSS',
    facts: [
      {
        value: '84%',
        label: 'используют AI или планируют',
        source: 'Stack Overflow 2025',
        href: 'https://survey.stackoverflow.co/2025/ai',
      },
      {
        value: '66%',
        label: 'получают код, который «почти правильный»',
        source: 'Stack Overflow 2025',
        href: 'https://survey.stackoverflow.co/2025/ai',
      },
      {
        value: '60k+',
        label: 'проектов содержат AGENTS.md',
        source: 'agents.md',
        href: 'https://agents.md/',
      },
    ],
    conclusionBefore: 'Правила агентов — проза.',
    conclusionAfter: 'NightCSS — проверка.',
    note: 'Семантический минималистичный фреймворк, который все советовали, архивирован. Место свободно.',
  },
  agent: {
    kicker: 'Работа с агентом',
    title: 'Контракт, который проверяет сборка.',
    lede: 'Skill объясняет агенту, как выглядит хороший результат. Checker проверяет, что он получился.',
    terminalLabel: 'nightcss-check',
    terminal: [
      '$ npx nightcss-check',
      '',
      'src/styles/card.css',
      '  4:23  error  Raw colour `#f4f4f2` outside a token file.  (raw-color)',
      '  7:5   error  `!important` is never needed.  (important)',
      '  5:5   warn   `padding` is out of order.  (property-order)',
      '',
      '2 errors, 1 warning',
    ],
    before: {
      label: 'До',
      code: `.card {
  background-color: #f4f4f2;
  padding: 13px;
  color: #26251e !important;
}`,
    },
    after: {
      label: 'После',
      code: `.card {
  padding: var(--nc-space-3);
  background: var(--nc-surface-raised);
  color: var(--nc-text);
}`,
    },
    caption:
      'Та же страница. Значения переехали в токены, override исчез, а порядок слоёв делает свою работу.',
    link: 'Открыть гайд для агентов',
    href: agents.ru,
  },
  cascade: {
    title: 'Слой под вашим CSS.',
    lede: 'Пять слоёв в одном файле. Ваш CSS вне слоёв лежит сверху и всегда побеждает.',
    yours: { name: 'ваш CSS', note: 'вне слоёв · всегда сверху' },
    layers: [
      {
        name: 'Утилиты',
        size: '9,7 КБ',
        body: 'Отступы, flex, grid, типографика, цвет, границы.',
        icon: 'squares-four',
      },
      {
        name: 'Layout',
        size: '0,9 КБ',
        body: 'container, grid, stack, cluster и ещё четыре.',
        icon: 'layout',
      },
      {
        name: 'База',
        size: '0,8 КБ',
        body: 'Заголовки, ссылки, код, таблицы, формы, медиа.',
        icon: 'text-aa',
      },
      {
        name: 'Токены',
        size: '1,7 КБ',
        body: 'Цвет, типографика, отступы, радиусы, тени.',
        icon: 'palette',
      },
      {
        name: 'Сброс',
        size: '0,3 КБ',
        body: 'Box model, отступы, медиа, формы.',
        icon: 'arrow-counter-clockwise',
      },
    ],
  },
  install: {
    title: 'Тот же HTML. Два браузера.',
    lede: 'Слева — то, что браузер рисует по умолчанию. Справа — тот же HTML после одного импорта и пары ваших правил.',
    compare: {
      title: 'Одна и та же разметка, дважды.',
      rawLabel: 'Браузер по умолчанию',
      styledLabel: 'NightCSS + ваш CSS',
      rawNote: 'Без стилей',
      styledNote: 'Один импорт и ваши правила',
      dividerLabel: 'Положение сравнения',
      dividerHint:
        'Двигайте разделитель мышью или стрелками клавиатуры, чтобы сравнить два варианта.',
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
    },
  },
  tokens: {
    title: 'Каждое значение — переменная.',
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
    link: 'Открыть документацию по токенам',
    href: '/ru/tokens/',
  },
  size: {
    title: 'Бандл по модулям.',
    total: '13,0',
    unit: 'КБ gzip',
    chartLabel: 'Бандл по модулям, gzip',
    headers: ['Модуль', 'Raw', 'gzip', 'brotli', 'gzip'],
    rows: sizeRows,
    note: 'Импортируйте один модуль — остальное не попадёт в браузер.',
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
        cells: ['—', '—', '--nc-*', '✓', '✓', '13,0 КБ'],
      },
    ],
    note: 'Размеры — примерный gzip последних мажорных версий; NightCSS измерен для лёгкого дефолта (полный бандл — 23,1 КБ).',
    link: 'Открыть руководство по установке',
    href: '/ru/installation/',
  },
  native: {
    title: 'Виджеты уже были в браузере.',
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
  showcase: {
    kicker: 'Витрина',
    title: 'Собрано агентом. Проверено человеком.',
    lede: 'Только реальные страницы. Когда первые проекты выйдут, они появятся здесь с before/after и выводом проверки.',
    status: 'Зарезервировано',
    slots: [
      {
        title: 'Страница SaaS-продукта',
        body: 'Лендинг, собранный по брифу, skill и checker.',
      },
      {
        title: 'Локальный сервис',
        body: 'Сайт небольшой компании с часами работы, формой и картой.',
      },
      {
        title: 'Личное портфолио',
        body: 'Одностраничное портфолио с кейсом и контактом.',
      },
    ],
    note: 'Без выдуманных логотипов, цифр и отзывов. Первые реальные проекты уже скоро.',
    link: 'Собрать страницу на NightCSS',
    href: agents.ru,
  },
  close: {
    title: 'Одна строка, дальше ваш CSS.',
    lede: 'Подключите файл, переопределите токен и дайте агенту написать остальное. Проверка сохранит чистоту.',
    primary: { label: 'Начать', href: docs.ru },
    secondary: { label: 'Для AI-агентов', href: agents.ru },
    word: 'nightcss',
  },
  footer: {
    columns: [
      {
        title: 'Читать',
        links: [
          { label: 'С чего начать', href: docs.ru },
          { label: 'Для AI-агентов', href: agents.ru },
          { label: 'Установка', href: '/ru/installation/' },
          { label: 'Дизайн-токены', href: '/ru/tokens/' },
          { label: 'Layout-примитивы', href: '/ru/layout/' },
        ],
      },
      {
        title: 'Использовать',
        links: [
          { label: 'Утилиты', href: '/ru/utilities/' },
          { label: 'Сброс и база', href: '/ru/reset-and-base/' },
          { label: 'Темы', href: '/ru/theming/' },
          { label: 'Нативные паттерны', href: nativeHref.ru },
          { label: 'Sass-пакет', href: '/ru/sass/' },
          { label: 'Миграция', href: '/ru/migration/' },
        ],
      },
      {
        title: 'Исходники',
        links: [
          { label: 'GitHub', href: github },
          { label: 'npm', href: npm },
          { label: 'CDN', href: 'https://cdn.jsdelivr.net/npm/nightcss@2/' },
          { label: 'Лицензия MIT', href: 'https://github.com/nightrunner91/nightcss/blob/main/LICENSE' },
        ],
      },
      {
        title: 'Проекты',
        links: [
          { label: 'NightVue', href: 'https://github.com/nightrunner91/nightvue' },
          { label: 'NightPack', href: 'https://github.com/nightrunner91/nightpack' },
          { label: 'Changelog', href: 'https://github.com/nightrunner91/nightcss/blob/main/CHANGELOG.md' },
          { label: 'English', href: '/' },
        ],
      },
    ],
  },
};

export const landing = { en, ru } as const;
export type LandingContent = typeof en;
