import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// The NightCSS site. It dogfoods NightCSS itself: both the docs theme and the
// landing page import the built bundle and re-theme it through `--nc-*` tokens.
//
// Docs are bilingual (EN root + RU under /ru/); the landing page is a custom
// Astro page at the site root (see src/pages/), not a Starlight template.
export default defineConfig({
  site: 'https://nightrunner91.github.io',
  base: '/nightcss/',
  integrations: [
    starlight({
      title: 'NightCSS',
      description: 'Zero-build CSS foundation: layers, tokens, reset, utilities, and layout primitives.',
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
          items: [
            { label: 'Getting Started', link: '/getting-started/' },
            { label: 'Installation', link: '/installation/' },
          ],
        },
        {
          label: 'Foundations',
          items: [
            { label: 'Design Tokens', link: '/tokens/' },
            { label: 'Reset & Base', link: '/reset-and-base/' },
            { label: 'Theming', link: '/theming/' },
          ],
        },
        {
          label: 'Utilities',
          items: [{ label: 'Utilities', link: '/utilities/' }],
        },
        {
          label: 'Layout',
          items: [{ label: 'Layout Primitives', link: '/layout/' }],
        },
        {
          label: 'Sass',
          items: [{ label: 'Sass Subpackage', link: '/sass/' }],
        },
        {
          label: 'Guides',
          items: [
            { label: 'Native Patterns', link: '/native-patterns/' },
            { label: 'Migration', link: '/migration/' },
          ],
        },
      ],
    }),
  ],
});
