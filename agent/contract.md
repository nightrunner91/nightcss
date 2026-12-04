# The NightCSS agent contract

This is the source of truth for agents that write pages with NightCSS. The skill,
the `AGENTS.md` snippet, and the docs all point here.

NightCSS is a foundation, not a component library. It gives you tokens, a reset,
layout primitives, and utilities. Your job is to use that vocabulary and stop.

The contract is enforced by `nightcss-check`. A page is not done until the check
passes.

---

## The ten rules

### 1. Semantic HTML before classes

Use the element that already means what you mean. Reach for a class only when no
element does the job.

```html
<!-- good -->
<header>
  <nav aria-label="Primary">…</nav>
</header>
<main>
  <article>…</article>
</main>
<footer>…</footer>

<!-- bad -->
<div class="header">
  <div class="nav">…</div>
</div>
<div class="main">
  <div class="article">…</div>
</div>
```

Do not use a `div` as a wrapper when `header`, `nav`, `main`, `section`,
`article`, `aside`, `footer`, `figure`, or `ul`/`ol` fits. Do not use a `div`
only to carry a class.

### 2. Tokens before raw values

Every colour, space, radius, shadow, type size, line height, and motion value
comes from a `--nc-*` token.

```css
/* good */
.card {
  padding: var(--nc-space-4);
  background: var(--nc-surface-raised);
  border: 1px solid var(--nc-border);
  border-radius: var(--nc-radius-md);
  color: var(--nc-text);
}

/* bad */
.card {
  padding: 16px;
  background: #f4f4f2;
  border: 1px solid #e3e3df;
  border-radius: 8px;
  color: #26251e;
}
```

If a value is missing from the token layer, add a token in your theme file. Do
not hard-code the value in a component rule.

### 3. Layout primitives before custom layout CSS

Use `container`, `stack`, `cluster`, `sidebar`, `switcher`, `cover`, `frame`, and
`grid` before writing your own flex or grid wrapper.

```html
<!-- good -->
<div class="stack">
  <h2>Release notes</h2>
  <p>…</p>
</div>

<!-- bad -->
<div class="release-notes">
  <h2>Release notes</h2>
  <p>…</p>
</div>
```

```css
/* bad: the primitive already exists */
.release-notes {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
```

A primitive can be tuned with its documented knob:

```html
<div class="stack" style="--stack-gap: var(--nc-space-6)">…</div>
```

### 4. Utilities are for one-off adjustments

A utility class is a small, local correction. It is not the design system.

```html
<!-- good: one adjustment on a semantic component -->
<article class="card">
  <h2 class="text-lg">…</h2>
</article>

<!-- bad: the component is a utility soup -->
<div class="d-flex flex-column gap-4 p-6 bg-surface radius-md shadow-sm text-sm">
  …
</div>
```

If an element needs more than a handful of utilities, it needs a semantic class.

### 5. A repeated pattern becomes a semantic class

When the same set of utilities appears twice, move it into component CSS and name
it after the thing, not after the styles.

```css
/* good */
.card {
  display: grid;
  gap: var(--nc-space-3);
  padding: var(--nc-space-4);
  border: 1px solid var(--nc-border);
  border-radius: var(--nc-radius-md);
  background: var(--nc-surface-raised);
}
```

```html
<article class="card">…</article>
```

One class per component. A modifier is a second class only when it changes the
component's meaning, not when it repeats a utility.

### 6. Flat selectors, no `!important`

NightCSS uses cascade layers. Unlayered CSS — yours — already wins. You do not
need specificity tricks.

- No ID selectors.
- No `!important`.
- No selector deeper than three levels.
- No inline `style` except custom-property knobs (`style="--stack-gap: …"`).
- No new `@layer` names. The five NightCSS layers are the whole order.

```css
/* good */
.card-title {
  margin: 0;
  font-size: var(--nc-text-lg);
}

/* bad */
#app .content > div.card > h2.title {
  margin: 0 !important;
}
```

### 7. Mobile-first, with NightCSS scales

Write the small screen first. Add a media query only when the layout genuinely
changes. Use the NightCSS breakpoints (`640`, `768`, `1024`, `1280`, `1536`) and
the spacing/type scales. Do not invent a parallel set of numbers.

```css
.card-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--nc-space-4);
}

@media (min-width: 768px) {
  .card-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
```

### 8. Accessibility is part of “done”

- One `<h1>`; headings in order.
- Landmarks: `header`, `nav`, `main`, `footer`.
- Every form control has a label.
- Every image has useful `alt` text, or `alt=""` when decorative.
- Focus is visible; do not remove outlines.
- Motion respects `prefers-reduced-motion` (NightCSS tokens already do).
- Interactive elements are `button` or `a`, not clickable `div`s.

### 9. Small diffs

Change the smallest set of files and lines that solves the task.

- Do not reformat a file you only touched once.
- Do not rename unrelated classes or tokens.
- Do not add a dependency for something the platform or NightCSS already does.
- Leave existing markup and CSS alone unless the task requires changing it.

### 10. Run the check before you finish

```bash
npm install -D nightcss-check
npx nightcss-check
```

Fix every error. Read every warning; fix the ones that are real. In CI, use
`npx nightcss-check --strict` so warnings fail the build too.

---

## Property order

Write declarations from the general to the specific, in seven groups. Inside a
group, go clockwise: top → right → bottom → left.

| # | Group | Properties |
|---|---|---|
| 1 | Position | `position`, `top`, `right`, `bottom`, `left`, `float`, `z-index` |
| 2 | Type | `display`, flex/grid properties, `gap`, `justify-*`, `align-*` |
| 3 | Size and spacing | `width`, `max-width`, `min-width`, `height`, `max-height`, `min-height`, `margin`, `padding` |
| 4 | Borders | `border`, `outline`, `border-radius`, `overflow` |
| 5 | Appearance | `background`, `background-color`, `background-image`, `background-position`, `background-repeat`, `background-size`, `opacity`, `box-shadow`, `object-fit` |
| 6 | Text | `color`, `font-size`, `line-height`, `letter-spacing`, `font-style`, `font-family`, `text-decoration`, `text-transform`, `text-shadow`, `text-align`, `white-space` |
| 7 | Motion | `cursor`, `transition`, `transform`, `animation` |

Notes:

- `text-style` is not a CSS property. Use `text-decoration`, `text-transform`,
  `font-variant`, and the other real properties.
- Shorthands come before their longhands: `margin` before `margin-top`,
  `background` before `background-color`.
- Custom properties (`--*`) go first in a rule, before group 1.
- The check reports a warning for order violations. Fix them; in `--strict` they
  are errors.

```css
/* good */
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

---

## Vocabulary

### Tokens

Use the semantic names first:

- Colour: `--nc-accent`, `--nc-surface`, `--nc-surface-raised`, `--nc-text`,
  `--nc-text-muted`, `--nc-border`, `--nc-ring`.
- Space: `--nc-space-0` … `--nc-space-24` (4 px steps).
- Radius: `--nc-radius-none`, `sm`, `md`, `lg`, `xl`, `full`.
- Shadow: `--nc-shadow-xs`, `sm`, `md`, `lg`.
- Type: `--nc-text-xs` … `--nc-text-4xl`, `--nc-leading-*`, `--nc-tracking-*`,
  `--nc-weight-*`.
- Motion: `--nc-duration-fast`, `base`, `slow`; `--nc-ease-standard`,
  `--nc-ease-emphasized`.
- Z-index: `--nc-z-base`, `dropdown`, `sticky`, `overlay`, `modal`, `toast`.

The palette names (`--nc-red`, `--nc-gray-4`, …) are legacy. Prefer semantic
tokens in new pages.

### Layout primitives

`container`, `stack`, `cluster`, `sidebar`, `switcher`, `cover`, `frame`, `grid`.

Each accepts a documented knob:

| Primitive | Knob |
|---|---|
| `stack` | `--stack-gap` |
| `cluster` | `--cluster-gap` |
| `sidebar` | `--sidebar-gap`, `--sidebar-width` |
| `switcher` | `--switcher-gap`, `--switcher-threshold` |
| `cover` | `--cover-gap`, `--cover-min` |
| `frame` | `--frame-ratio` |

### Utilities

Utilities are grouped by purpose: display, flex, alignment, gap, padding, margin,
sizing, position, inset, z-index, type, colour, border, radius, shadow, opacity,
rotation, motion. Use them for a single adjustment. When the adjustment repeats,
promote it to a component class.

---

## Definition of done

- The page uses semantic landmarks and headings.
- Colours, spacing, radii, shadows, and motion come from tokens.
- Layout uses primitives where they fit.
- Repeated patterns live in component CSS with semantic class names.
- No `!important`, ID selectors, inline visual styles, or new layers.
- Declarations follow the property order.
- `npx nightcss-check` reports no errors.
- Warnings have been read; real ones are fixed.
