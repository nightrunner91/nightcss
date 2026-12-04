# 003 — Fade the mobile menu instead of hard-cutting it

- **Status**: DONE
- **Commit**: 2c3cef3
- **Severity**: LOW (additive polish)
- **Category**: Missed opportunity
- **Estimated scope**: 1 CSS file, ~20 lines (`docs/src/styles/landing.css`)

## Problem

The mobile menu is the only full-screen overlay on the landing page and it
appears and disappears in one frame. The styles in
`docs/src/styles/landing.css:673–684`:

```css
/* mobile menu */
.menu-wrap {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: grid;
  background: var(--bg);
}

.menu-wrap[hidden] {
  display: none;
}
```

The toggle in `docs/src/components/LandingPage.astro:1302–1332` flips the
`hidden` attribute and `body.menu-open`; with `display: none` in the same frame
there is nothing to transition, so opening and closing read as a cut. An
occasional full-screen surface is allowed a short standard animation (180–250 ms),
and this one explains where the overlay came from without delaying the menu.

## Target

Fade the overlay in and out over 200 ms, keeping the existing `hidden`
behaviour and the scroll lock exactly as they are. Use CSS only — no JavaScript
changes.

Replace the two rules above with:

```css
/* mobile menu */
.menu-wrap {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: grid;
  background: var(--bg);
  opacity: 1;
  transition:
    opacity 200ms var(--ease),
    display 200ms var(--ease);
  transition-behavior: allow-discrete;
}

.menu-wrap[hidden] {
  display: none;
  opacity: 0;
}

@starting-style {
  .menu-wrap:not([hidden]) {
    opacity: 0;
  }
}
```

Why this shape:

- `@starting-style` supplies the transparent first frame when `hidden` is
  removed; without it the transition would have no start value.
- `transition-behavior: allow-discrete` keeps `display: none` from being applied
  for the 200 ms of the exit, so the overlay can fade out before it goes away.
- Browsers without `@starting-style` / `allow-discrete` simply show and hide the
  menu instantly, exactly as today — no broken intermediate state.
- The global reduced-motion block at the end of `landing.css` cuts the
  transition to 0.01 ms, so the menu becomes instant for those users; no extra
  rule is needed.

## Repo conventions to follow

- The standard duration and curve already live in
  `docs/src/styles/landing.css:64–65`: `--dur: 180ms` and
  `--ease: cubic-bezier(0.2, 0.8, 0.2, 1)`. This overlay is a little larger than
  a control, so 200 ms is used; keep `var(--ease)`.
- The island header (`landing.css:383–395`) is the exemplar of a multi-property
  transition driven by a state class; this is the same idea with a native
  `hidden` attribute.
- The menu's markup and JS stay untouched.

## Steps

1. In `docs/src/styles/landing.css`, replace `.menu-wrap` and
   `.menu-wrap[hidden]` with the target rules.
2. Add the `@starting-style` block immediately after them.
3. Leave `docs/src/components/LandingPage.astro` alone.

## Boundaries

- Do NOT change the menu markup, the `hidden` attribute, focus handling, or the
  `body.menu-open` scroll lock.
- Do NOT animate the panel's children or add a slide; the fade alone is the
  scope.
- Do NOT add `will-change`.
- If the rules at 673–684 have moved or changed since commit `2c3cef3`, STOP and
  report.

## Verification

- **Mechanical**: `npm run docs:build` must pass.
- **Feel check**: `npm run docs:dev`, open the landing page at a 390 px
  viewport (this change is explicitly mobile; a second screenshot is required
  per `AGENTS.md`):
  - Opening the menu fades the page into the full-screen panel over ~200 ms;
    the panel is instantly interactive as it fades in.
  - Closing it (X, Escape, or a link) fades back to the page over ~200 ms; the
    page cannot scroll while the overlay is visible.
  - Open and close quickly several times: the menu must end in the correct
    state with no stuck overlay.
  - Enable `prefers-reduced-motion: reduce`: opening and closing are instant.
  - Keyboard: toggle, Escape, and focus return still behave as before.
- **Screenshot**: one at 390 px with the menu open (and one with it closed if
  the visual diff is unclear).
- **Done when**: the menu fades both ways at 390 px, reduced motion is instant,
  and all menu behaviour is unchanged.
