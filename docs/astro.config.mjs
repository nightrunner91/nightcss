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
          label: 'CSS',
          translations: { ru: 'CSS' },
          items: [
            { label: 'Utilities', translations: { ru: 'Утилиты' }, link: '/utilities/' },
            {
              label: 'Layout Primitives',
              translations: { ru: 'Layout-примитивы' },
              link: '/layout/',
            },
            { label: 'Sass Subpackage', translations: { ru: 'Sass-пакет' }, link: '/sass/' },
          ],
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
            { label: 'Migration', translations: { ru: 'Миграция' }, link: '/migration/' },
          ],
        },
      ],
    }),
  ],
});
