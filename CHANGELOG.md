# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Added

- Design tokens (`--nc-*`) for color, type, space, radius, shadow, motion, z-index, and breakpoints.
- Cascading layers (`nightcss.reset/tokens/base/layout/utilities`).
- Modern reset (Andy Bell school) and base element styles.
- Light/dark theming via `light-dark()` and `color-scheme`, with `[data-theme]` overrides.
- Lightning CSS build producing `dist/nightcss.css` and module bundles.
- Size and layer-order tests.
- Utility classes: display, flexbox, spacing, sizing, typography, semantic color, border, shadow, position, overflow, interaction, and accessibility.
- Token escape hatch (`--p`, `--m`, `--gap`, `--w`, `--h`, `--radius`, …) so arbitrary values work without a build.
- Layout primitives: `container`, `grid`, `stack`, `cluster`, `sidebar`, `switcher`, `cover`, and `frame`.
- `dist/layout.css` and `dist/utilities.css` module bundles with `nightcss/layout` and `nightcss/utilities` exports.
- Stylelint configuration and `npm run lint` script.
- Optional Sass subpackage (`nightcss/scss`): token maps, `var(--nc-*)` accessor functions, `color-mix(in oklch)` color helpers, and breakpoint/typography/sizing mixins — all on the modern module system (`@use`/`@forward`, `sass:map`, no `!important`, no `@import`).
- Bilingual (EN + RU) Starlight documentation site, dogfooding NightCSS for its own theme.
- Custom landing page with a live Theme Lab (accent, radius, density, contrast sliders driving `--nc-*` tokens at runtime), install tabs, module size numbers, and a feature comparison table.
- Native-pattern guides for `<dialog>`, `popover`, `<details>`, `<select>`, `:has()`, and `field-sizing`.
- Migration guide from NightVue/NightPack.
- Docs quality gate (`tests/docs.mjs`): axe accessibility scans and Playwright screenshots.
- GitHub Pages deployment workflow (`docs.yml`).
