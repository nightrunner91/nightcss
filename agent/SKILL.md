---
name: nightcss
description: Build clean, reviewable pages with NightCSS, the CSS foundation for agent-built pages. Use when a project installs NightCSS, asks for an agent-native CSS foundation, or needs a page whose CSS an agent can write without utility soup, raw colours, or invented properties.
---

# NightCSS

NightCSS is a small CSS foundation: tokens, a reset, layout primitives, and
utilities. It is not a component library. Your job is to use the existing
vocabulary and stop.

The full contract lives in `agent/contract.md` in the NightCSS package. If it is
available, read it before writing CSS. This skill summarises what you need.

## Workflow

1. Check that NightCSS is installed and imported once:
   `@import "nightcss";` or a `<link>` to `nightcss.min.css`.
2. Read the contract. If the project has its own tokens, use them before the
   defaults.
3. Write semantic HTML first. Add classes only when an element or a primitive
   does not already express the meaning.
4. Write component CSS with `--nc-*` tokens. Use layout primitives before custom
   flex/grid.
5. Run `npx nightcss-check` before you finish. Install it once with
   `npm install -D nightcss-check`. Fix errors, read warnings.
6. In CI, run `npx nightcss-check --strict`.

## The ten rules

1. **Semantic HTML before classes.** `header`, `nav`, `main`, `section`,
   `article`, `footer`; no `div` soup.
2. **Tokens before raw values.** `--nc-space-*`, `--nc-text`, `--nc-radius-*`,
   `--nc-shadow-*`, `--nc-duration-*`. No hex, `rgb()`, or magic numbers in
   component CSS.
3. **Layout primitives before custom layout.** `container`, `stack`, `cluster`,
   `sidebar`, `switcher`, `cover`, `frame`, `grid`.
4. **Utilities are for one-off adjustments.** More than a handful on one element
   means the element needs a semantic class.
5. **A repeated pattern becomes a semantic class.** Name it after the thing
   (`.card`, `.pricing`, `.post-meta`), not after the styles.
6. **Flat selectors, no `!important`.** No IDs, no deep nesting, no inline
   visual styles, no new `@layer` names.
7. **Mobile-first.** Use the NightCSS breakpoints (`640`, `768`, `1024`, `1280`,
   `1536`) and scales. Do not invent a parallel number set.
8. **Accessibility is part of done.** Landmarks, heading order, labels, alt text,
   visible focus, reduced motion.
9. **Small diffs.** Do not reformat or rename unrelated code.
10. **Run `npx nightcss-check`.**

## Property order

Declarations go from general to specific, in seven groups. Inside a group, go
clockwise: top → right → bottom → left.

1. Position: `position`, `top`, `right`, `bottom`, `left`, `float`, `z-index`
2. Type: `display`, flex/grid properties, `gap`, `justify-*`, `align-*`
3. Size and spacing: width/height, `margin`, `padding`
4. Borders: `border`, `outline`, `border-radius`, `overflow`
5. Appearance: `background-*`, `opacity`, `box-shadow`, `object-fit`
6. Text: `color`, `font-*`, `line-height`, `letter-spacing`, `text-*`,
   `white-space`
7. Motion: `cursor`, `transition`, `transform`, `animation`

Shorthands before longhands (`margin` before `margin-top`). Custom properties
first in the rule.

```css
.card {
  position: relative;
  display: grid;
  gap: var(--nc-space-3);
  max-width: 32rem;
  padding: var(--nc-space-4);
  border: 1px solid var(--nc-border);
  border-radius: var(--nc-radius-md);
  background: var(--nc-surface-raised);
  color: var(--nc-text);
  transition: border-color var(--nc-duration-fast) var(--nc-ease-standard);
}
```

## What the check catches

Errors:

- unknown properties and invalid values;
- `!important`;
- raw colours outside the token files;
- new `@layer` names;
- inline `style` other than `--*` knobs;
- classes shaped like NightCSS utilities but missing from the API.

Warnings:

- more than six utilities on one element;
- div soup, or a page without `<main>`;
- px magic numbers outside the scale;
- component CSS with no `--nc-*` token;
- declaration order.

## Commands

```bash
npx nightcss-check
npx nightcss-check --strict
npx nightcss-check src/styles/card.css --html dist/index.html
npx nightcss-check --json
```

Config lives in `.nightcssrc.json`. A minimal file:

```json
{
  "css": ["src/**/*.css"],
  "html": ["dist/**/*.html"],
  "tokenFiles": ["src/tokens/**/*.css"]
}
```

## Good and bad

```html
<!-- good -->
<article class="card">
  <h2 class="card-title">Release notes</h2>
  <p>…</p>
</article>

<!-- bad -->
<div class="d-flex flex-column gap-4 p-6 bg-surface radius-md shadow-sm">
  <div class="text-lg font-bold">Release notes</div>
  <div>…</div>
</div>
```

```css
/* good */
.card-title {
  margin: 0;
  font-size: var(--nc-text-lg);
}

/* bad */
#app .card h2 {
  margin: 0 !important;
  font-size: 19px;
  color: #26251e;
}
```

## Docs

- Getting started and agent workflow: https://nightcss.vercel.app/getting-started/#agents
- Tokens: https://nightcss.vercel.app/tokens/
- Layout primitives: https://nightcss.vercel.app/layout/
- Utilities: https://nightcss.vercel.app/utilities/
- Contract: https://github.com/nightrunner91/nightcss/blob/main/agent/contract.md
