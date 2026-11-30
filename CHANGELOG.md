# Changelog

All notable changes to NightCSS are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and the project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
From `1.0.0` on, class names, `--nc-*` tokens, layer names, and package exports
are public API: any rename or removal is a major release.

## [1.0.0] - 2026-11-30

The first stable release. The `0.1.0-alpha.0` API is unchanged; this release
freezes it.

### Added

- Design tokens (`--nc-*`) for color, type, space, radius, shadow, motion,
  z-index, and breakpoints.
- Cascading layers (`nightcss.reset/tokens/base/layout/utilities`).
- Modern reset (Andy Bell school) and base element styles.
- Light/dark theming via `light-dark()` and `color-scheme`, with `[data-theme]`
  overrides.
- Lightning CSS build producing `dist/nightcss.css` and module bundles.
- Utility classes: display, flexbox, spacing, sizing, typography, semantic
  color, border, shadow, position, overflow, interaction, and accessibility.
- Token escape hatch (`--p`, `--m`, `--gap`, `--w`, `--h`, `--radius`, …) so
  arbitrary values work without a build.
- Layout primitives: `container`, `grid`, `stack`, `cluster`, `sidebar`,
  `switcher`, `cover`, and `frame`.
- `dist/layout.css` and `dist/utilities.css` module bundles with
  `nightcss/layout` and `nightcss/utilities` exports.
- Optional Sass subpackage (`nightcss/scss`): token maps, `var(--nc-*)`
  accessor functions, `color-mix(in oklch)` color helpers, and
  breakpoint/typography/sizing mixins — all on the modern module system
  (`@use`/`@forward`, `sass:map`, no `!important`, no `@import`).
- Bilingual (EN + RU) Starlight documentation site, dogfooding NightCSS for its
  own theme.
- Custom landing page with a live Theme Lab (accent, radius, density, contrast
  sliders driving `--nc-*` tokens at runtime), install tabs, module size
  numbers, and a feature comparison table.
- Native-pattern guides for `<dialog>`, `popover`, `<details>`, `<select>`,
  `:has()`, and `field-sizing`.
- Migration guide from NightVue/NightPack.
- Docs quality gate (`tests/docs.mjs`): axe accessibility scans and Playwright
  screenshots.
- GitHub Pages deployment workflow (`docs.yml`).

### Changed

- Version bumped from `0.1.0-alpha.0` to `1.0.0`; the `alpha` npm tag is no
  longer the recommended install.
- Releases are managed with [Changesets](https://github.com/changesets/changesets).
  The release workflow publishes with npm provenance once `NPM_TOKEN` is set.

### Fixed

- Starlight's own `.sidebar` no longer collides with the NightCSS layout
  primitive: `custom.css` now resets it outside the layers and
  `tests/docs.mjs` guards against regressions.
- Documentation links are relative so they survive the GitHub Pages
  `base: '/nightcss/'` prefix.

## [0.1.0-alpha.0] - 2026-11-29

First public pre-release: tokens, reset, base styles, theming, utilities,
layout primitives, the Sass subpackage, and the bilingual documentation site.
Published under the `alpha` npm tag.
