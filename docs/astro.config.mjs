import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// The NightCSS site. It dogfoods NightCSS: the landing page imports the full
// bundle, and the docs shell is themed from the NightCSS token layer.
//
// Docs are bilingual (EN root + RU under /ru/); the landing page is a custom
// Astro page at the site root (see src/pages/), not a Starlight template.
//
// The site is hosted on Vercel at the domain root, so no subpath base is set.
const base = '/';

// Old combined pages, kept as redirects so inbound links keep working after the
// split into one page per utility.
const utilitiesRedirects = {
  '/utilities/display-and-flex/': '/utilities/display/',
  '/utilities/spacing/': '/utilities/padding/',
  '/utilities/typography/': '/utilities/type-scale/',
  '/utilities/color-gradients/': '/utilities/color/',
  '/utilities/surfaces/': '/utilities/border/',
  '/utilities/effects/': '/utilities/opacity/',
};

const redirects = Object.fromEntries(
  Object.entries(utilitiesRedirects).flatMap(([from, to]) => [
    [from, to],
    [`/ru${from}`, `/ru/${to.slice(1)}`],
  ]),
);

const fontPreloads = [
  'geist-latin',
  'geist-cyrillic',
  'geist-mono-latin',
  'phosphor-regular',
].map((name) => ({
  tag: 'link',
  attrs: {
    rel: 'preload',
    href: `${base}fonts/${name}.woff2`,
    as: 'font',
    type: 'font/woff2',
    crossorigin: true,
  },
}));

export default defineConfig({
  site: 'https://nightcss.vercel.app',
  base,
  redirects,
  devToolbar: { enabled: false },
  integrations: [
    starlight({
      title: 'NightCSS',
      description: 'The CSS foundation for agent-built pages: tokens, reset, layout primitives, utilities, and a checkable contract.',
      favicon: '/brand/favicon.svg?v=3',
      head: fontPreloads,
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        ru: { label: 'Русский', lang: 'ru' },
      },
      customCss: ['./src/styles/custom.css'],
      components: {
        SiteTitle: './src/components/SiteTitle.astro',
        ThemeSelect: './src/components/ThemeSelect.astro',
        LanguageSelect: './src/components/LanguageSelect.astro',
      },
      editLink: {
        baseUrl: 'https://github.com/nightrunner91/nightcss/edit/main/docs/',
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/nightrunner91/nightcss' },
      ],
      sidebar: [
        {
          label: 'Start Here',
          translations: { ru: 'Начало' },
          items: [
            {
              label: 'Getting Started',
              translations: { ru: 'С чего начать' },
              link: '/getting-started/',
            },
            { label: 'Installation', translations: { ru: 'Установка' }, link: '/installation/' },
          ],
        },
        {
          label: 'Agent Workflow',
          translations: { ru: 'Работа с агентами' },
          items: [
            {
              label: 'AI Agents',
              translations: { ru: 'AI-агенты' },
              link: '/agents/',
            },
          ],
        },
        {
          label: 'Foundations',
          translations: { ru: 'Основы' },
          items: [
            { label: 'Design Tokens', translations: { ru: 'Дизайн-токены' }, link: '/tokens/' },
            {
              label: 'Reset & Base',
              translations: { ru: 'Сброс и база' },
              link: '/reset-and-base/',
            },
            { label: 'Theming', translations: { ru: 'Темы' }, link: '/theming/' },
          ],
        },
        {
          label: 'Utilities',
          translations: { ru: 'Утилиты' },
          items: [
            { label: 'Overview', translations: { ru: 'Обзор' }, link: '/utilities/' },
            {
              label: 'Layout',
              translations: { ru: 'Раскладка' },
              items: [
                { label: 'Display', translations: { ru: 'Display' }, link: '/utilities/display/' },
                { label: 'Flex', translations: { ru: 'Flex' }, link: '/utilities/flex/' },
                {
                  label: 'Alignment',
                  translations: { ru: 'Выравнивание' },
                  link: '/utilities/alignment/',
                },
                { label: 'Gap', translations: { ru: 'Gap' }, link: '/utilities/gap/' },
                { label: 'Grid', translations: { ru: 'Сетка' }, link: '/utilities/grid/' },
                { label: 'Padding', translations: { ru: 'Padding' }, link: '/utilities/padding/' },
                { label: 'Margin', translations: { ru: 'Margin' }, link: '/utilities/margin/' },
                {
                  label: 'Space Between',
                  translations: { ru: 'Промежутки' },
                  link: '/utilities/space-between/',
                },
                { label: 'Sizing', translations: { ru: 'Размеры' }, link: '/utilities/sizing/' },
                {
                  label: 'Position',
                  translations: { ru: 'Позиция' },
                  link: '/utilities/position/',
                },
                { label: 'Inset', translations: { ru: 'Смещения' }, link: '/utilities/inset/' },
                { label: 'Z-index', translations: { ru: 'Z-index' }, link: '/utilities/z-index/' },
              ],
            },
            {
              label: 'Type',
              translations: { ru: 'Типографика' },
              items: [
                {
                  label: 'Type Scale',
                  translations: { ru: 'Шкала текста' },
                  link: '/utilities/type-scale/',
                },
                { label: 'Weight', translations: { ru: 'Начертание' }, link: '/utilities/weight/' },
                {
                  label: 'Line Height',
                  translations: { ru: 'Интерлиньяж' },
                  link: '/utilities/line-height/',
                },
                {
                  label: 'Tracking',
                  translations: { ru: 'Трекинг' },
                  link: '/utilities/tracking/',
                },
                {
                  label: 'Text Alignment',
                  translations: { ru: 'Выравнивание текста' },
                  link: '/utilities/text-alignment/',
                },
                {
                  label: 'Text Transform',
                  translations: { ru: 'Трансформация текста' },
                  link: '/utilities/text-transform/',
                },
                {
                  label: 'Text Decoration',
                  translations: { ru: 'Декорация текста' },
                  link: '/utilities/text-decoration/',
                },
                {
                  label: 'White Space',
                  translations: { ru: 'Пробелы' },
                  link: '/utilities/white-space/',
                },
                {
                  label: 'Word Break',
                  translations: { ru: 'Перенос слов' },
                  link: '/utilities/word-break/',
                },
                {
                  label: 'Truncation',
                  translations: { ru: 'Обрезка' },
                  link: '/utilities/truncation/',
                },
                {
                  label: 'Font Style',
                  translations: { ru: 'Стиль шрифта' },
                  link: '/utilities/font-style/',
                },
                {
                  label: 'Font Family',
                  translations: { ru: 'Шрифтовые семейства' },
                  link: '/utilities/font-family/',
                },
                { label: 'Lists', translations: { ru: 'Списки' }, link: '/utilities/lists/' },
              ],
            },
            {
              label: 'Color',
              translations: { ru: 'Цвет' },
              items: [
                { label: 'Color', translations: { ru: 'Цвет' }, link: '/utilities/color/' },
                {
                  label: 'Gradients',
                  translations: { ru: 'Градиенты' },
                  link: '/utilities/gradients/',
                },
              ],
            },
            {
              label: 'Surface',
              translations: { ru: 'Поверхности' },
              items: [
                { label: 'Border', translations: { ru: 'Граница' }, link: '/utilities/border/' },
                { label: 'Radius', translations: { ru: 'Радиус' }, link: '/utilities/radius/' },
                { label: 'Shadow', translations: { ru: 'Тень' }, link: '/utilities/shadow/' },
              ],
            },
            {
              label: 'Effects & Motion',
              translations: { ru: 'Эффекты и движение' },
              items: [
                {
                  label: 'Opacity',
                  translations: { ru: 'Прозрачность' },
                  link: '/utilities/opacity/',
                },
                {
                  label: 'Rotation',
                  translations: { ru: 'Поворот' },
                  link: '/utilities/rotation/',
                },
                { label: 'Motion', translations: { ru: 'Движение' }, link: '/utilities/motion/' },
              ],
            },
          ],
        },
        {
          label: 'Layout Primitives',
          translations: { ru: 'Layout-примитивы' },
          link: '/layout/',
        },
        {
          label: 'Guides',
          translations: { ru: 'Гайды' },
          items: [
            {
              label: 'Native Patterns',
              translations: { ru: 'Нативные паттерны' },
              link: '/native-patterns/',
            },
            { label: 'Sass Subpackage', translations: { ru: 'Sass-пакет' }, link: '/sass/' },
            { label: 'Migration', translations: { ru: 'Миграция' }, link: '/migration/' },
          ],
        },
      ],
    }),
  ],
});
