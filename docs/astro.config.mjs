import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// The NightCSS docs site. It dogfoods NightCSS itself: the custom stylesheet
// imports the built bundle and re-themes it through `--nc-*` tokens.
export default defineConfig({
  site: 'https://nightrunner91.github.io',
  base: '/nightcss/',
  integrations: [
    starlight({
      title: 'NightCSS',
      description: 'Zero-build CSS foundation: layers, tokens, reset, utilities, and layout primitives.',
      customCss: ['./src/styles/custom.css'],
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
