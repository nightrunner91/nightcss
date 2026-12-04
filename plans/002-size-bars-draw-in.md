# 002 — Let the size bars draw themselves once on entry

- **Status**: TODO
- **Commit**: 2c3cef3
- **Severity**: LOW (additive polish)
- **Category**: Missed opportunity
- **Estimated scope**: 1 Astro file (1 script insertion) + 1 CSS rule

## Problem

The bundle-size chart is the one place on the page that explains a proportion,
and it currently appears already complete. The segments are laid out at their
final widths from the first paint:

`docs/src/components/LandingPage.astro:539–547`

```astro
              <div class="measure-bar" role="img" aria-label={chartLabel}>
                {
                  moduleRows.map((row, index) => (
                    <span
                      data-size-segment={index}
                      style={`--w: ${(Number(row[4]) / moduleTotal) * 100}%; --layer: var(--layer-${moduleKey(row[0])})`}
                    />
                  ))
                }
              </div>
```

with the width fixed in CSS at `docs/src/styles/landing.css:2200–2217`:

```css
.measure-bar {
  display: flex;
  overflow: hidden;
  block-size: 32px;
  border-radius: 2px;
  background: var(--line);
}

.measure-bar span {
  display: block;
  inline-size: var(--w);
  background: color-mix(in srgb, var(--layer, var(--accent)) 70%, var(--line));
  cursor: pointer;
  transition:
    inline-size 0.6s var(--ease),
    background-color 0.2s var(--ease),
    opacity 0.2s var(--ease);
}
```

As the section scrolls into view, a single left-to-right draw-in would make the
five proportions legible at a glance. This is an additive polish item: it must
never hide the bars when JavaScript is unavailable or when the section is
captured off screen.

## Target

Each segment grows from its own left edge with a 40 ms stagger, once, when the
chart first comes into view. Widths stay in the layout, so nothing reflows; the
animation is `transform` only.

CSS — add `transform-origin` to the existing rule (do not touch the transition
list):

```css
.measure-bar span {
  display: block;
  inline-size: var(--w);
  background: color-mix(in srgb, var(--layer, var(--accent)) 70%, var(--line));
  cursor: pointer;
  transform-origin: left center;
  transition:
    inline-size 0.6s var(--ease),
    background-color 0.2s var(--ease),
    opacity 0.2s var(--ease);
}
```

Script — insert this block in `docs/src/components/LandingPage.astro` directly
after the existing size-chart hover wiring (after the `sizeSegments.forEach(…)`
/ `sizeLegends.forEach(…)` lines in the `if (sizeChart instanceof HTMLElement)`
block, around line 1089):

```js
      /* The size bars draw themselves once, when the chart first comes into
         view: each segment grows from its left edge, a beat after the one
         before. Nothing is hidden before that, so the chart is still complete
         without script, in print, and in a screenshot. */
      const measureChart = document.querySelector(".measure");
      const measureBarEl = document.querySelector(".measure-bar");
      if (
        measureChart instanceof HTMLElement &&
        measureBarEl instanceof HTMLElement &&
        "IntersectionObserver" in window
      ) {
        const measureSegments = [
          ...measureBarEl.querySelectorAll("span"),
        ];
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const drawOnce = new IntersectionObserver(
          (entries) => {
            if (!entries.some((entry) => entry.isIntersecting)) return;
            drawOnce.disconnect();
            if (motion.matches) return;
            measureSegments.forEach((segment, index) => {
              segment.animate(
                [{ transform: "scaleX(0)" }, { transform: "none" }],
                {
                  duration: 600,
                  delay: index * 40,
                  easing: "cubic-bezier(0.2, 0.8, 0.2, 1)",
                  fill: "backwards",
                },
              );
            });
          },
          { threshold: 0.45 },
        );
        drawOnce.observe(measureChart);
      }
```

Notes for the executor:

- The literal `cubic-bezier(0.2, 0.8, 0.2, 1)` in the WAAPI call is the same
  curve as the `--ease` token; WAAPI cannot read custom properties, so it is
  repeated here on purpose.
- The observer watches `.measure` (the whole number + chart block), not the
  32 px bar, so the animation starts when the section is genuinely on screen
  rather than at the viewport edge.

## Repo conventions to follow

- Duration/curve vocabulary lives in `docs/src/styles/landing.css:64–65`
  (`--ease: cubic-bezier(0.2, 0.8, 0.2, 1);`, `--dur: 180ms`). This animation is
  explanatory and may be longer, so 600 ms is intentional.
- Follow the IntersectionObserver shape already used for the cascade in
  `docs/src/components/LandingPage.astro:1046–1062` (one observer, add state,
  disconnect).
- The global `@media (prefers-reduced-motion: reduce)` block at the end of
  `landing.css` already nukes animations and transitions; the explicit
  `motion.matches` guard keeps the bars visible rather than merely fast.

## Steps

1. `docs/src/styles/landing.css`: add `transform-origin: left center;` to
   `.measure-bar span` (after `cursor: pointer;`).
2. `docs/src/components/LandingPage.astro`: insert the script block after the
   size-chart hover wiring, before the wave block.
3. No markup changes.

## Boundaries

- Do NOT add a pre-hidden state (no `opacity: 0`, no `scaleX(0)` in CSS).
- Do NOT animate the legend rows, the total number, or the ledger table.
- Do NOT switch the chart to `inline-size` animation; the point is to avoid layout.
- Do NOT change the existing hover highlight behaviour.
- If the selectors or the surrounding code do not match commit `2c3cef3`,
  STOP and report.

## Verification

- **Mechanical**: `npm run docs:build` must pass. `npm run test:docs` is optional
  (`npm run docs:build && npm run test:docs`) and includes axe plus screenshots.
- **Feel check**: `npm run docs:dev`, open the landing page, scroll to
  `#size`, and confirm:
  - The five segments grow left to right once, each starting 40 ms after the
    previous one; the first segment starts as the chart becomes half visible.
  - Hovering a segment or a legend row still dims the others exactly as before
    (the grow animation must not fight the opacity transition).
  - Reload with the size section already in view (open `#size`, then reload):
    the bars draw once, without a full-width flash first.
  - Enable `prefers-reduced-motion: reduce`: the bars are full width and never
    animate.
  - Disable JavaScript: the bars are still full width.
- **Screenshot**: one at 1440 px of `#size` after the animation has finished;
  the chart must match the previous layout exactly.
- **Done when**: the chart draws once on entry, stays complete without JS and in
  reduced motion, and the hover highlight is unchanged.
