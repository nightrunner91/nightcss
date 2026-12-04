<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/public/brand/lockup-horizontal-dark.svg">
    <img src="docs/public/brand/lockup-horizontal.svg" alt="NightCSS" width="260">
  </picture>
</h1>

<p align="center">
  <strong>The CSS foundation for agent-built pages.</strong>
</p>

<p align="center">
  <strong><img src="https://flagcdn.com/w20/us.png" width="20"> English</strong> | <a href="README.ru.md"><img src="https://flagcdn.com/w20/ru.png" width="20"> Russian</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-2.0.0-blue?style=for-the-badge" alt="Version">
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License">
  <img src="https://img.shields.io/badge/Node.js-%3E%3D18-6da55f?style=for-the-badge&logo=node.js" alt="Node Version">
</p>

<p align="center">
  <a href="https://nightcss.vercel.app/"><strong>Documentation</strong></a> ·
  <a href="https://nightcss.vercel.app/ru/">Документация на русском</a>
</p>

## Table of Contents

- [Project Overview](#project-overview)
- [For AI agents](#for-ai-agents)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Quick Start](#quick-start)
- [Usage](#usage)
- [Configuration](#configuration)
  - [Theming](#theming)
- [Roadmap](#roadmap)
- [Lineage](#lineage)
- [Development](#development)
  - [Available Scripts](#available-scripts)
  - [Running Tests](#running-tests)
  - [Releasing](#releasing)
- [Changelog](#changelog)
- [Contributing](#contributing)
- [License](#license)

## Project Overview

NightCSS is a drop-in CSS foundation. Link one stylesheet and your page gets a modern reset, sensible defaults for headings, forms, and media, and a complete set of `--nc-*` design tokens for color, typography, spacing, and dark mode. It is plain CSS built on `@layer` and custom properties: you theme it by overriding variables, and your own unlayered styles always win.

It sits between a bare reset and a full framework — more than a reset, because of the tokens and theming, and less than Bootstrap, because there are no components and no JavaScript.

> [!NOTE]
> `2.0.0` makes the default bundle lean: core plus base utilities, with breakpoint variants and per-family modules as separate imports. Class names, `--nc-*` tokens, layer names, and package exports remain frozen public API: a rename or removal is a major release. The API is enforced by `tests/api-snapshot.json` in CI.

## For AI agents

NightCSS is built to be written by agents and reviewed by people. It gives an
agent a small vocabulary — tokens, layout primitives, utilities — and a contract
that says when to stop. `nightcss-check` turns that contract into a build step:
it reads CSS and built HTML, reports errors and warnings, and fails CI when the
output is not clean.

- **Skill** — [`agent/SKILL.md`](agent/SKILL.md) for agents that support Agent Skills.
- **Contract** — [`agent/contract.md`](agent/contract.md): ten rules and the declaration order.
- **`AGENTS.md` snippet** — [`agent/AGENTS.md`](agent/AGENTS.md) for agents without skills.
- **Discovery index** — [`llms.txt`](llms.txt).
- **Check** — `npm install -D nightcss-check`, then `npx nightcss-check`.

The short version: semantic HTML, `--nc-*` tokens, layout primitives before
custom flex/grid, no `!important`, no utility soup, and run the check before you
finish. The full guide is at
[nightcss.vercel.app/getting-started](https://nightcss.vercel.app/getting-started/#agents).

## Features

- **Zero build step** — one `<link>` or `@import`; no bundler, no PostCSS chain, no config file.
- **Cascading layers** — `@layer` gives predictable specificity; your own unlayered CSS always wins, with no `!important`.
- **Design tokens** — `--nc-*` custom properties for color, type, space, radius, shadow, motion, and z-index.
- **Runtime theming** — light/dark through `light-dark()` and `color-scheme`, with `[data-theme]` overrides.
- **Modern reset and base** — Andy Bell-school reset plus sensible element, form, and media defaults.
- **Token escape hatch** — every scale utility reads a `--nc-*` variable with a fallback, so arbitrary values work without a build.
- **Utility classes** — display, flex, grid, spacing, sizing, typography, color, gradients, borders, radius, shadows, opacity, rotation, motion, and z-index. Every family reads a `--nc-*` token, accepts an inline knob, and the generated families ship breakpoint variants.
- **Layout primitives** — `container`, `grid`, `stack`, `cluster`, `sidebar`, `switcher`, `cover`, and `frame`, implemented with `gap`, `flex-wrap`, and `min()`/`clamp()` instead of media queries.
- **Documentation** — a bilingual class reference grouped by layout, typography, colour, surfaces, and motion, with live examples and copyable markup.
- **Agent layer** — an installable skill, a ten-rule contract, an `AGENTS.md` snippet, `llms.txt`, and `nightcss-check` for CSS and built HTML.

## Tech Stack

| Technology | Purpose |
|---|---|
| [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS) | The product itself: tokens, layers, reset, base, utilities |
| [Lightning CSS](https://lightningcss.dev/) | Minification and prefixing in the build script |
| [Node.js](https://nodejs.org/) | Build and test tooling (no runtime dependency) |

## Project Structure

```text
nightcss/
├── src/
│   ├── index.css             # Entry: layer order + module imports
│   ├── reset.css             # Modern reset (Andy Bell school)
│   ├── tokens/               # Design tokens (--nc-*)
│   │   ├── color.css
│   │   ├── type.css
│   │   ├── space.css
│   │   ├── radius.css
│   │   ├── shadow.css
│   │   ├── motion.css
│   │   ├── z.css
│   │   └── breakpoint.css
│   ├── base/                 # Base element styles
│   │   ├── elements.css
│   │   ├── forms.css
│   │   └── media.css
│   ├── layout/               # Layout primitives
│   │   ├── container.css
│   │   ├── grid.css
│   │   ├── stack.css
│   │   ├── cluster.css
│   │   ├── sidebar.css
│   │   ├── switcher.css
│   │   ├── cover.css
│   │   └── frame.css
│   ├── utilities/            # Utility classes
│   │   ├── display.css
│   │   ├── flex.css
│   │   ├── spacing.css
│   │   ├── sizing.css
│   │   ├── typography.css
│   │   ├── color.css
│   │   ├── border.css
│   │   ├── shadow.css
│   │   ├── position.css
│   │   ├── overflow.css
│   │   ├── interaction.css
│   │   └── a11y.css
│   ├── themes/               # Opt-in [data-theme] overrides
│   │   ├── light.css
│   │   └── dark.css
│   └── legacy/               # NightVue SCSS core (reference only)
├── scripts/
│   └── build.mjs             # Lightning CSS build
├── tests/
│   ├── size.mjs              # Size budget assertions
│   ├── layer-order.mjs       # Layer order and !important checks
│   ├── scss.mjs              # Sass subpackage checks
│   ├── api.mjs               # Frozen class/token API check
│   ├── api-snapshot.json     # 1.0.0 public API snapshot
│   ├── docs.mjs              # axe + Playwright docs gate
│   └── fixtures/             # Checker fixture pages
├── agent/                    # Skill, contract, AGENTS.md snippet
├── packages/
│   └── nightcss-check/       # Dev-only checker CLI
├── .changeset/               # Pending release notes
├── docs/                     # Astro Starlight docs + landing page
├── llms.txt                  # Agent discovery index
├── package.json
├── LICENSE
├── CHANGELOG.md
├── CONTRIBUTING.md
├── README.md
└── README.ru.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) `>=18` (build tooling only — NightCSS has no runtime dependency).

### Installation

```bash
git clone https://github.com/nightrunner91/nightcss.git
cd nightcss
npm install
```

### Quick Start

```bash
npm run build
```

This writes the compiled CSS to `dist/`, including the lean default bundle (`nightcss.css`), the full bundle (`nightcss.full.css`), and the per-family utility modules.

## Usage

There are four setups. The default is lean; breakpoint classes are opt-in.

| You want | Import |
| --- | --- |
| Default (13.0 KB gzip) | `nightcss` |
| Default plus breakpoint classes | `nightcss`, then `nightcss/utilities/responsive` |
| Everything in one file (23.1 KB gzip) | `nightcss/full` |
| Foundation without utilities | `nightcss/core` |

From a CDN, pin the major version:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/nightcss@2/dist/nightcss.min.css">
```

That link is the lean default. Breakpoint classes need the responsive file after
it:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/nightcss@2/dist/nightcss.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/nightcss@2/dist/utilities.responsive.min.css">
```

The order matters: `.p-md-4` and `.p-4` have the same specificity. If a class like
`p-md-4` or `d-lg-none` does nothing, the responsive file is missing.

Or add the compiled stylesheet from a local build:

```html
<link rel="stylesheet" href="dist/nightcss.css">
```

Or install from npm and import it:

```bash
npm install nightcss
```

```css
@import "nightcss";
```

The default import is lean: core plus base utilities. Breakpoint variants
(`p-md-4`, `d-lg-none`, …) ship separately:

```css
@import "nightcss";
@import "nightcss/utilities/responsive";
```

Or take the full bundle, which is the pre-2.0 one-import file:

```css
@import "nightcss/full";
```

Individual modules are exported too:

```css
@import "nightcss/core";                  /* without utilities */
@import "nightcss/reset";
@import "nightcss/tokens";
@import "nightcss/base";
@import "nightcss/layout";
@import "nightcss/utilities";             /* base utilities */
@import "nightcss/utilities/responsive";  /* breakpoints */
@import "nightcss/utilities/full";        /* base + breakpoints */
```

Per-family utilities are available as `nightcss/utilities/<family>`, with a
`<family>/responsive` companion for breakpoint variants:

```css
@import "nightcss/core";
@import "nightcss/utilities/spacing";
@import "nightcss/utilities/spacing/responsive";
```

### Sass subpackage

NightCSS also ships an optional Sass subpackage (`nightcss/scss`) for projects that write SCSS: token maps, `var(--nc-*)` accessor functions, `color-mix(in oklch)` color helpers, and a few small mixins — all on the modern module system (`@use`/`@forward`, `sass:map`, no `!important`, no `@import`).

```scss
@use "nightcss/scss" as nc;

.card {
  padding: nc.nc-space(4);
  border-radius: nc.nc-radius("md");
  box-shadow: nc.nc-shadow("md");
  color: nc.nc-color("text");
  background: nc.nc-tint(nc.nc-color("accent"), 92%);
}
```

The functions use the same scales as the utility classes: `nc-space(4)` and `p-4` both resolve to `--nc-space-4`, and plain CSS can read that token directly.

The token maps are re-exported too, for compile-time access and math: `map.get(nc.$nc-space, 4)` → `1rem`.

That is all there is to it — NightCSS needs no JavaScript and no bundler configuration.

## Configuration

NightCSS is configured entirely through CSS custom properties. Override any token on `:root` to re-theme the foundation at runtime:

```css
:root {
  --nc-accent: oklch(45% 0.2 280);
  --nc-radius-md: 0.75rem;
  --nc-space-4: 1.25rem;
}
```

| Group | Tokens |
|---|---|
| Color | `--nc-accent`, `--nc-accent-contrast`, `--nc-surface`, `--nc-surface-raised`, `--nc-text`, `--nc-text-muted`, `--nc-border`, `--nc-ring` |
| Type | `--nc-font-sans`, `--nc-font-mono`, `--nc-text-xs`…`--nc-text-4xl`, `--nc-leading-*`, `--nc-tracking-*`, `--nc-weight-*` |
| Space | `--nc-space-0`…`--nc-space-24` (4px steps) |
| Radius | `--nc-radius-none`, `--nc-radius-sm`, `--nc-radius-md`, `--nc-radius-lg`, `--nc-radius-xl`, `--nc-radius-full` |
| Shadow | `--nc-shadow-xs`, `--nc-shadow-sm`, `--nc-shadow-md`, `--nc-shadow-lg` |
| Motion | `--nc-duration-fast`, `--nc-duration-base`, `--nc-duration-slow`, `--nc-ease-standard`, `--nc-ease-emphasized` |
| Z-index | `--nc-z-base`, `--nc-z-dropdown`, `--nc-z-sticky`, `--nc-z-overlay`, `--nc-z-modal`, `--nc-z-toast` |

### Escape hatch

Every scale utility reads a short custom property with a token fallback, so arbitrary values work inline without a build:

```html
<div class="p-4" style="--p: 37px">
  <div class="w-4" style="--w: 12rem"></div>
</div>
```

| Family | Variable |
|---|---|
| Padding (`p-*`, `px-*`, `py-*`) | `--p` |
| Margin (`m-*`, `mx-*`, `my-*`) | `--m` |
| Gap (`gap-*`) | `--gap` |
| Vertical rhythm (`space-y-*`) | `--space-y` |
| Width / height (`w-*`, `h-*`) | `--w`, `--h` |
| Min/max dimensions | `--min-w`, `--max-w`, `--min-h` |
| Border radius (`rounded-*`) | `--radius` |
| Font size (`text-*`) | `--text-size` |
| Box shadow (`shadow-*`) | `--shadow` |

### Theming

The theme follows the operating system's `color-scheme` automatically via `light-dark()`. To force a theme, set a `data-theme` attribute and import the matching override:

```html
<html data-theme="dark">
```

```css
@import "nightcss/themes/dark";
```

## Roadmap

- **`2.0.0` (current)** — lean default: core plus base utilities, breakpoint variants and per-family modules as separate imports, and the pre-2.0 one-import bundle kept as `nightcss/full`.
- **`1.0.0`** — first stable release: tokens, reset, base styles, theming, utility classes, layout primitives, the Sass subpackage, and a bilingual documentation site. The class and token API is frozen.
- **Next** — adoption work: directory listings, CDN catalogs, and write-ups on the zero-build approach. Additive changes ship as minor releases; any rename or removal is a major release.

## Lineage

NightCSS is a reimagining of the author's earlier projects for modern CSS. It keeps the ideas worth keeping — the 4px spacing scale, the generated utility families, the type and shadow scales — and modernizes the implementation: `@layer` instead of `!important`, `--nc-*` tokens instead of compile-time hex values, and `color-mix()` instead of a precomputed shade matrix.

| Project | Status | Legacy demo |
|---|---|---|
| [NightVue](https://github.com/nightrunner91/nightvue) | Archived (Vue 2 EOL) | [nightrunner91.github.io/nightvue](https://nightrunner91.github.io/nightvue/) |
| [NightPack](https://github.com/nightrunner91/nightpack) | Archived (Webpack 4) | No public demo |

The migration guide in the [documentation](https://nightcss.vercel.app/migration/) maps the old classes, breakpoints, and Sass helpers to NightCSS.

## Development

### Available Scripts

| Command | Description |
|---|---|
| `npm run build` | Bundle and minify the CSS into `dist/` |
| `npm run lint` | Lint the source CSS with Stylelint |
| `npm test` | Run the size, layer, Sass, API-freeze, and checker tests |
| `npm run check` | Run `nightcss-check` on the source CSS |
| `npm run test:check` | Run the checker fixture suite |
| `npm run checker:api` | Regenerate the checker's class and token snapshot |
| `npm run test:size` | Check the gzip size budget |
| `npm run test:layers` | Verify layer order, `!important`-freedom, and no duplicate selectors |
| `npm run test:modules` | Verify per-family files cover every class in the full utility bundle |
| `npm run test:scss` | Compile the Sass subpackage and verify it is modernized |
| `npm run test:api` | Compare the compiled classes and `--nc-*` tokens with the frozen snapshot |
| `npm run test:docs` | Run axe accessibility checks and Playwright screenshots on the built docs |
| `npm run changeset` | Record a release note and bump type for unreleased changes |
| `npm run version` | Apply pending changesets and update `CHANGELOG.md` |
| `npm run release` | Publish unpublished versions with npm provenance |

### Running Tests

```bash
npm test
```

The suite asserts the core bundle stays under 8 KB gzip, the lean default under 16 KB, the full bundle under 25 KB, and that the layer order, `!important`-free guarantee, duplicate-free output, and per-family module coverage hold in the compiled CSS. It also compiles the Sass subpackage and compares every compiled class and `--nc-*` token with `tests/api-snapshot.json`, so an accidental rename or removal fails before it ships.

### Releasing

Releases are managed with [Changesets](https://github.com/changesets/changesets):

1. Add a changeset for every user-visible change: `npm run changeset`.
2. Push to `main`. The release workflow opens a **Version Packages** pull request.
3. Merge that pull request. The workflow publishes to npm with provenance, creates the git tag, and writes the GitHub release.

The repository needs an `NPM_TOKEN` secret with publish rights. Version bumps in the pull request update `package.json` and `CHANGELOG.md`; do not edit them by hand.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for the release history.

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) and open an issue first to discuss the change you would like to make.

1. Fork the project.
2. Create a feature branch.
3. Commit your changes.
4. Push to the branch.
5. Open a pull request.

## License

This project is licensed under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤ by <a href="https://t.me/nightrunner91">nightrunner91</a>
</p>
