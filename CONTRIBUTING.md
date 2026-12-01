# Contributing to NightCSS

Thanks for helping. NightCSS is a small CSS foundation, so the review bar is
mostly about keeping the output predictable: layers, tokens, no `!important`,
no runtime dependency, and a frozen public API.

## Before you start

Open an issue for anything larger than a typo or a one-line fix. Class names,
`--nc-*` tokens, layer names, and package exports are public API as of `1.0.0`;
a rename or removal is a major release, so discuss it first.

## Setup

Node.js 24 is what CI uses.

```bash
git clone https://github.com/nightrunner91/nightcss.git
cd nightcss
npm ci
npm run build
npm test
npm run lint
```

For the documentation site:

```bash
npm run docs:build
npx playwright install chromium   # first run only
npm run test:docs
```

## What the checks mean

- `npm run build` writes `dist/` with Lightning CSS. Never edit `dist/` by hand;
  it is generated and git-ignored.
- `npm test` runs the size budgets, layer order and `!important` checks, the Sass
  subpackage checks, and the API snapshot comparison.
- `npm run test:api` compares the compiled class and token lists with
  `tests/api-snapshot.json`. Update the snapshot only when the change is
  intentional and the changeset says so:
  `node tests/api.mjs --update`.
- `npm run test:docs` builds nothing itself — run `npm run docs:build` first. It
  runs axe accessibility scans and Playwright screenshots.

## Adding a change

1. Keep the change inside the existing layering model: reset, tokens, base,
   layout, utilities. User CSS outside `@layer` must keep winning.
2. Use tokens (`--nc-*`) and `color-mix(in oklch, …)` rather than precomputed
   hex ladders. Enumerable families (scales, palette shades, breakpoint
   suffixes) belong in `scripts/utilities.mjs`; they are generated at build time,
   so the class and token surfaces cannot drift.
3. Do not add `!important`, runtime JavaScript, or a consumer-facing config file.
   The utility manifest is an authoring tool; published CSS stays prebuilt.
4. Add or update the matching page under `docs/src/content/docs/` and its
   Russian counterpart under `docs/src/content/docs/ru/`. Keep the two versions
   in sync.
5. Add a changeset:

   ```bash
   npm run changeset
   ```

   Use **patch** for fixes, **minor** for additive classes/tokens/exports, and
   **major** for anything renamed or removed.

## Commit style

Use a short Conventional Commit prefix, matching the existing history:

```text
feat(utilities): add tabular-nums
fix(layout): stop sidebar from shrinking labels
docs(ru): sync theming page with EN
ci: cache Playwright browsers
```

## Releasing

Maintainers only:

1. Merge the **Version Packages** pull request that the release workflow opens.
2. The same workflow publishes to npm with provenance, creates the git tag, and
   writes the GitHub release.
3. The repository needs an `NPM_TOKEN` secret with publish rights. Do not bump
   `version` or edit `CHANGELOG.md` by hand.

## License

By contributing, you agree that your contribution is licensed under the MIT
License.
