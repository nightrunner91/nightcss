# nightcss-check

Validate NightCSS output before review.

`nightcss-check` reads CSS and built HTML and reports the things agents get wrong:
invented properties, raw colours, `!important`, new cascade layers, utility soup,
declaration-order drift, and component CSS that never touches the token layer.

Errors fail the build. Warnings do not. `--strict` promotes warnings to errors for
CI.

## Install

```bash
npm install -D nightcss-check
```

Node 18 or newer.

## Use

```bash
npx nightcss-check
npx nightcss-check --strict
npx nightcss-check src/styles/card.css --html dist/index.html
npx nightcss-check --json
```

By default it checks `src/**/*.css` and `dist/**/*.html`. Pass paths, directories,
or globs to override the CSS input. `--html` can be repeated.

Exit codes:

- `0` — no errors (warnings are allowed unless `--strict`).
- `1` — errors, or warnings under `--strict`.
- `2` — bad arguments or config.

## What it checks

### Errors

| Rule | Catches |
|---|---|
| `unknown-property` | invented property names, with a suggestion |
| `invalid-value` | values the CSS grammar rejects |
| `important` | every `!important` |
| `raw-color` | hex, `rgb()`, `oklch()`, and named colours outside token files |
| `layer` | new or anonymous `@layer` names |
| `inline-style` | inline declarations other than `--*` knobs |
| `unknown-utility` | classes shaped like NightCSS utilities but missing from the API |

### Warnings

| Rule | Catches |
|---|---|
| `utility-density` | more than six utilities on one element |
| `div-soup` | many `div`s and no semantic landmarks |
| `missing-landmark` | a page without `<main>` |
| `magic-number` | px values outside the documented scale |
| `component-tokens` | component rules with visual declarations but no `--nc-*` |
| `property-order` | declarations outside the seven-group order |

## Config

`.nightcssrc.json` in the project root:

```json
{
  "css": ["src/**/*.css"],
  "html": ["dist/**/*.html"],
  "tokenFiles": ["src/tokens/**/*.css", "src/themes/**/*.css"],
  "ignore": ["src/generated/**"],
  "rules": {
    "utility-density": { "severity": "warn", "max": 8 },
    "property-order": "warn",
    "magic-number": "off"
  }
}
```

Rule values are `"error"`, `"warn"`, or `"off"`. `utility-density` also takes
`max`.

`tokenFiles` is the list of files where raw colours are allowed. Everything else
must use `--nc-*`.

## Programmatic use

```js
import { checkProject, loadConfig } from 'nightcss-check';

const config = loadConfig({ cwd: process.cwd() });
const result = checkProject({ cwd: process.cwd(), config, strict: true });

console.log(result.errors, result.warnings);
```

## Part of NightCSS

- [Agent contract](https://github.com/nightrunner91/nightcss/blob/main/agent/contract.md)
- [Getting started and agent workflow](https://nightcss.vercel.app/getting-started/#agents)
- [NightCSS](https://nightcss.vercel.app/)

MIT.
