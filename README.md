# <p align="center">NightCSS</p>

<p align="center">
  <strong>A zero-build CSS foundation with layers, design tokens, a reset, utilities, and layout primitives — no config, no JavaScript, no build step.</strong>
</p>

<p align="center">
  <strong><img src="https://flagcdn.com/w20/us.png" width="20"> English</strong> | <a href="README.ru.md"><img src="https://flagcdn.com/w20/ru.png" width="20"> Russian</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-0.1.0-blue?style=for-the-badge" alt="Version">
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License">
  <img src="https://img.shields.io/badge/Node.js-%3E%3D18-6da55f?style=for-the-badge&logo=node.js" alt="Node Version">
</p>

## Table of Contents

- [Project Overview](#project-overview)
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
- [Development](#development)
  - [Available Scripts](#available-scripts)
  - [Running Tests](#running-tests)
- [Contributing](#contributing)
- [License](#license)

## Project Overview

NightCSS is a zero-build CSS foundation: cascading layers, design tokens, a modern reset, base styles, and — in the next releases — utilities and layout primitives. It ships as plain CSS with no configuration file, no JavaScript, and no build step. Link one file and style with `--nc-*` variables and classes.

NightCSS is a reimagining and evolution of the author's earlier [NightVue](https://github.com/nightrunner91/nightvue) and NightPack projects, rebuilt for modern web development. The old SCSS core — `@import`, `map-get`, `!important` everywhere, a Bootstrap-style grid — is replaced with native `@layer`, `oklch()` and `color-mix()`, container queries, and runtime theming.

The project deliberately does not compete on the number of utility classes. Its position is the combination Tailwind and Open Props do not offer together: zero build step, predictable layers, semantic tokens, and layout primitives, all without JavaScript.

> [!NOTE]
> NightCSS is pre-release (`0.1.0`). The current version ships tokens, the reset, base styles, and theming. Utilities and layout primitives are under active development.

## Features

- **Zero build step** — one `<link>` or `@import`; no bundler, no PostCSS chain, no config file.
- **Cascading layers** — `@layer` gives predictable specificity; your own unlayered CSS always wins, with no `!important`.
- **Design tokens** — `--nc-*` custom properties for color, type, space, radius, shadow, motion, and z-index.
- **Runtime theming** — light/dark through `light-dark()` and `color-scheme`, with `[data-theme]` overrides.
- **Modern reset and base** — Andy Bell-school reset plus sensible element, form, and media defaults.
- **Token escape hatch** — every scale utility reads a `--nc-*` variable with a fallback, so arbitrary values work without a build.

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
│   ├── themes/               # Opt-in [data-theme] overrides
│   │   ├── light.css
│   │   └── dark.css
│   └── legacy/               # NightVue SCSS core (reference only)
├── scripts/
│   └── build.mjs             # Lightning CSS build
├── tests/
│   ├── size.mjs              # Size budget assertions
│   └── layer-order.mjs       # Layer order and !important checks
├── package.json
├── LICENSE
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

This writes the compiled CSS to `dist/`, including the full bundle (`nightcss.css`) and minified modules.

## Usage

Add the compiled stylesheet to your page:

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

Individual modules are exported too:

```css
@import "nightcss/reset";
@import "nightcss/tokens";
@import "nightcss/base";
```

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

### Theming

The theme follows the operating system's `color-scheme` automatically via `light-dark()`. To force a theme, set a `data-theme` attribute and import the matching override:

```html
<html data-theme="dark">
```

```css
@import "nightcss/themes/dark";
```

## Roadmap

- **`0.1.0` (current)** — tokens, reset, base styles, theming.
- **Next** — utility classes (spacing, sizing, typography, color, display) and layout primitives (`stack`, `cluster`, `sidebar`, `switcher`, `cover`, `frame`).
- **Later** — documentation site, native-pattern guides (`<dialog>`, `popover`, `<details>`, `:has()`), and the `1.0.0` API freeze.

## Development

### Available Scripts

| Command | Description |
|---|---|
| `npm run build` | Bundle and minify the CSS into `dist/` |
| `npm test` | Run the size and layer-order tests |
| `npm run test:size` | Check the gzip size budget |
| `npm run test:layers` | Verify layer order and absence of `!important` |

### Running Tests

```bash
npm test
```

The suite asserts the core bundle stays under 8 KB gzip and that the layer order and `!important`-free guarantee hold in the compiled output.

## Contributing

Contributions are welcome. Please open an issue first to discuss the change you would like to make.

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
