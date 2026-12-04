# 004 — Give the popover and the dialog an entrance

- **Status**: TODO
- **Commit**: 2c3cef3
- **Severity**: MEDIUM (additive; the only two surfaces that appear from nowhere)
- **Category**: Missed opportunity / Physicality
- **Estimated scope**: 1 CSS file, two rules extended (`docs/src/styles/landing.css`)

## Problem

The native-pattern cards demo a popover and a modal, and both appear and
disappear in a single frame, with no spatial relationship to the control that
opened them.

Popover — `docs/src/styles/landing.css:3019–3056`:

```css
.popover-menu {
  position: fixed;
  position-anchor: --nc-pop;
  position-area: bottom span-left;
  inset: auto;
  margin: 8px 0 0;
  padding: 12px;
  border: 1px solid var(--line-strong);
  border-radius: var(--r-lg);
  background: var(--bg);
  color: var(--ink);
  box-shadow: 0 18px 48px color-mix(in srgb, var(--ink) 18%, transparent);
}
```

Dialog — `docs/src/styles/landing.css:3089–3107`:

```css
.native-dialog {
  position: fixed;
  inset: 0;
  block-size: fit-content;
  max-block-size: min(90svh, 560px);
  margin: auto;
  overflow: auto;
  inline-size: min(100% - 32px, 440px);
  padding: 24px;
  border: 1px solid var(--line-strong);
  border-radius: var(--r-xl);
  background: var(--bg);
  color: var(--ink);
}

.native-dialog::backdrop {
  background: color-mix(in srgb, #0a0d14 62%, transparent);
  backdrop-filter: blur(2px);
}
```

The popover is anchored to its trigger (`position-anchor` / `position-area`
already exist), so it should scale from that corner rather than fade from the
centre. The dialog is a modal and appears centred, so scaling from the centre is
correct there. Both are occasional surfaces, which allows the standard 150–200 ms.

## Target

Popover — extend the existing rule and add the open/starting states:

```css
.popover-menu {
  position: fixed;
  position-anchor: --nc-pop;
  position-area: bottom span-left;
  inset: auto;
  margin: 8px 0 0;
  padding: 12px;
  border: 1px solid var(--line-strong);
  border-radius: var(--r-lg);
  background: var(--bg);
  color: var(--ink);
  box-shadow: 0 18px 48px color-mix(in srgb, var(--ink) 18%, transparent);
  opacity: 0;
  transform: translateY(-4px) scale(0.97);
  transform-origin: top right;
  transition:
    opacity var(--dur) var(--ease),
    transform var(--dur) var(--ease),
    display var(--dur) var(--ease),
    overlay var(--dur) var(--ease);
  transition-behavior: allow-discrete;
}

.popover-menu:popover-open {
  opacity: 1;
  transform: none;
}

@starting-style {
  .popover-menu:popover-open {
    opacity: 0;
    transform: translateY(-4px) scale(0.97);
  }
}
```

Dialog — extend the rule, add the open/starting states, and give the backdrop
its own fade:

```css
.native-dialog {
  position: fixed;
  inset: 0;
  block-size: fit-content;
  max-block-size: min(90svh, 560px);
  margin: auto;
  overflow: auto;
  inline-size: min(100% - 32px, 440px);
  padding: 24px;
  border: 1px solid var(--line-strong);
  border-radius: var(--r-xl);
  background: var(--bg);
  color: var(--ink);
  opacity: 0;
  transform: scale(0.97);
  transition:
    opacity 200ms var(--ease),
    transform 200ms var(--ease),
    display 200ms var(--ease),
    overlay 200ms var(--ease);
  transition-behavior: allow-discrete;
}

.native-dialog[open] {
  opacity: 1;
  transform: none;
}

@starting-style {
  .native-dialog[open] {
    opacity: 0;
    transform: scale(0.97);
  }
}

.native-dialog::backdrop {
  background: color-mix(in srgb, #0a0d14 62%, transparent);
  backdrop-filter: blur(2px);
  opacity: 0;
  transition:
    opacity 200ms var(--ease),
    overlay 200ms var(--ease),
    display 200ms var(--ease);
  transition-behavior: allow-discrete;
}

.native-dialog[open]::backdrop {
  opacity: 1;
}

@starting-style {
  .native-dialog[open]::backdrop {
    opacity: 0;
  }
}
```

Why this shape:

- `:popover-open` / `[open]` are the only states where the surface is visible;
  the transition needs an explicit start (`@starting-style`) and an explicit
  end (the base rule at `opacity: 0`).
- `display` and `overlay` join the transition list with
  `transition-behavior: allow-discrete` so a closing popover/dialog stays in the
  top layer while it fades out instead of vanishing in one frame. This is the
  canonical pattern for native `<dialog>` and `popover`.
- The popover's `transform-origin: top right` matches
  `position-area: bottom span-left`: the anchor is at the popover's top-right
  corner. It is a real origin, not the centre.
- The dialog is exempt from origin rules (it appears centred); `scale(0.97)`
  is deliberately above the `scale(0)` floor.
- Without `@starting-style` / `allow-discrete` support the surfaces simply open
  and close instantly, which is the current behaviour — no broken state.

## Repo conventions to follow

- `--dur` (180 ms) and `--ease` are defined in
  `docs/src/styles/landing.css:64–65`; use them for the popover.
- The dialog's 200 ms is the modal step of the same scale, matching the island
  header's approach of one explicit duration per surface.
- The existing native dialog markup uses `form method="dialog"` and
  `showModal()`; do not change the JS.
- The popover already relies on modern CSS (anchor positioning), so
  `@starting-style` and `allow-discrete` fit the page's baseline.

## Steps

1. In `docs/src/styles/landing.css`, replace `.popover-menu` with the target
   rule and add `.popover-menu:popover-open` plus its `@starting-style` block
   directly below.
2. Replace `.native-dialog` with the target rule, add `.native-dialog[open]`
   and its `@starting-style` block, then extend `.native-dialog::backdrop` and
   add `[open]::backdrop` and its `@starting-style` block.
3. Do not touch the popover/dialog markup or the scripts.

## Boundaries

- Do NOT change `position-area`, `position-anchor`, `inset`, sizes, colours, or
  z-index.
- Do NOT animate `backdrop-filter` (only its opacity).
- Do NOT wrap the surfaces in new elements or move them in the DOM.
- Do NOT add a scale to the centred dialog's content or a slide to the popover.
- If the rules at 3019–3056 or 3089–3107 have moved or changed since commit
  `2c3cef3`, STOP and report.

## Verification

- **Mechanical**: `npm run docs:build` must pass. Optionally
  `npm run docs:build && npm run test:docs` for the axe scan.
- **Feel check**: `npm run docs:dev`, open the landing page, scroll to `#native`:
  - Click the fourth card's button: the popover grows from its top-right
    corner toward the bottom-left in ~180 ms, with no visible two-state overlap.
    Click outside (light dismiss) and through a link: it fades out in place
    instead of disappearing.
  - Click the first card's button: the dialog scales from `0.97` and fades in
    over 200 ms while the backdrop fades. Escape and both form buttons close it
    with a fade, not a cut.
  - Focus is trapped in the dialog and restored on close, exactly as before.
  - In DevTools → Animations set playback to 10% and confirm the popover starts
    at ~0.97 scale and the dialog at 0.97, and that the backdrop fades.
  - Enable `prefers-reduced-motion: reduce`: both surfaces open and close
    instantly.
  - In a browser without View Transition-era CSS support (or with the
    `@starting-style` rules disabled in DevTools), both still open and close
    correctly, just instantly.
- **Screenshot**: one at 1440 px with the dialog open; the layout and centring
  must be identical to before.
- **Done when**: the popover visibly belongs to its trigger, the dialog and
  backdrop fade, and both still work with keyboard, Escape, and reduced motion.
