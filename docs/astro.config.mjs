import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// The NightCSS site. It dogfoods NightCSS: the landing page imports the full
// bundle, and the docs shell is themed from the NightCSS token layer.
//
// Docs are bilingual (EN root + RU under /ru/); the landing page is a custom
// Astro page at the site root (see src/pages/), not a Starlight template.
const base = '/nightcss/';

const fontPreloads = ['geist-latin', 'geist-cyrillic', 'geist-mono-latin'].map((name) => ({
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
  site: 'https://nightrunner91.github.io',
  base,
  devToolbar: { enabled: false },
  integrations: [
    starlight({
      title: 'NightCSS',
      description: 'Zero-build CSS foundation: layers, tokens, reset, utilities, and layout primitives.',
      head: fontPreloads,
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        ru: { label: 'Русский', lang: 'ru' },
      },
      customCss: ['./src/styles/custom.css'],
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
                {
                  label: 'Display & Flex',
                  translations: { ru: 'Display и Flex' },
                  link: '/utilities/display-and-flex/',
                },
                { label: 'Grid', translations: { ru: 'Сетка' }, link: '/utilities/grid/' },
                { label: 'Spacing', translations: { ru: 'Отступы' }, link: '/utilities/spacing/' },
                { label: 'Sizing', translations: { ru: 'Размеры' }, link: '/utilities/sizing/' },
                {
                  label: 'Position & Z-index',
                  translations: { ru: 'Позиция и Z-index' },
                  link: '/utilities/position/',
                },
              ],
            },
            {
              label: 'Type & Color',
              translations: { ru: 'Типографика и цвет' },
              items: [
                {
                  label: 'Typography',
                  translations: { ru: 'Типографика' },
                  link: '/utilities/typography/',
                },
                {
                  label: 'Color & Gradients',
                  translations: { ru: 'Цвет и градиенты' },
                  link: '/utilities/color-gradients/',
                },
              ],
            },
            {
              label: 'Surfaces & Motion',
              translations: { ru: 'Поверхности и движение' },
              items: [
                {
                  label: 'Borders, Radius & Shadows',
                  translations: { ru: 'Границы, радиус и тени' },
                  link: '/utilities/surfaces/',
                },
                {
                  label: 'Opacity & Rotation',
                  translations: { ru: 'Прозрачность и поворот' },
                  link: '/utilities/effects/',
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
