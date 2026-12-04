# 005 — Crossfade the page when the theme flips

- **Status**: TODO
- **Commit**: 2c3cef3
- **Severity**: LOW (additive; the largest state change on the page currently teleports)
- **Category**: Missed opportunity
- **Estimated scope**: 1 new script file, 2 component scripts edited, 2 CSS additions

## Problem

Changing the light/dark theme repaints the entire page in one frame. Both
controls write the root attribute directly.

Desktop/header toggle — `docs/src/components/HeaderPreferences.astro:76–87`:

```ts
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const next = current() === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(storageKey, next);
      } catch {
        /* the theme still flips for this session */
      }
      root.dataset.theme = next;
      sync();
    });
  });
```

Mobile menu segmented switch — `docs/src/components/ThemeSwitch.astro:63–66`:

```ts
  function setTheme(theme: string): void {
    localStorage.setItem(storageKey, theme);
    paint(theme);
  }
```

Every surface, the hero haze, the header island, and both controls switch in the
same frame. A theme toggle is an occasional action, so a short whole-page
crossfade (200 ms) is allowed and keeps the viewer oriented. There is no
interaction to interrupt, so a one-shot transition is correct here.

## Target

Use the same-document View Transitions API, behind a small shared helper so the
two controls cannot drift apart.

### 1. New file `docs/src/scripts/theme-transition.ts`

```ts
/* One crossfade for a theme flip: the old state is snapshotted, the theme
   changes, and the two states crossfade. Instant when the viewer asked for
   reduced motion or the browser has no View Transitions. */

type ViewTransitionDocument = Document & {
  startViewTransition?: (
    callback: () => void,
  ) => { finished: Promise<void> };
};

export function commitTheme(callback: () => void): void {
  const doc = document as ViewTransitionDocument;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || typeof doc.startViewTransition !== "function") {
    callback();
    return;
  }
  const root = document.documentElement;
  /* Every transition on the page is disabled for the snapshot: a property that
     is still easing would be captured mid-way, and the incoming frame would
     show the old colours again. */
  root.classList.add("is-theme-swapping");
  const transition = doc.startViewTransition(callback);
  const done = () => root.classList.remove("is-theme-swapping");
  transition.finished.then(done, done);
}
```

### 2. `docs/src/components/HeaderPreferences.astro`

Add the import at the top of the `<script>`:

```ts
import { commitTheme } from '../scripts/theme-transition';
```

Replace the click handler's direct write:

```ts
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const next = current() === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(storageKey, next);
      } catch {
        /* the theme still flips for this session */
      }
      commitTheme(() => {
        root.dataset.theme = next;
        sync();
      });
    });
  });
```

### 3. `docs/src/components/ThemeSwitch.astro`

Add the import next to the existing one:

```ts
import { initSwitchIndicator } from '../scripts/switch-indicator';
import { commitTheme } from '../scripts/theme-transition';
```

Replace `setTheme`:

```ts
  function setTheme(theme: string): void {
    localStorage.setItem(storageKey, theme);
    commitTheme(() => paint(theme));
  }
```

### 4. `docs/src/styles/landing.css`

Add both rules after the `::selection` block (`landing.css:228–231`):

```css
/* A theme flip is committed as a snapshot: every property must jump to its
   final value inside the incoming frame. If a transition is still easing, the
   snapshot would capture the old colour and the crossfade would show it twice. */
.is-theme-swapping *,
.is-theme-swapping *::before,
.is-theme-swapping *::after {
  transition: none !important;
}

::view-transition-old(root),
::view-transition-new(root) {
  animation-duration: 200ms;
  animation-timing-function: cubic-bezier(0.2, 0.8, 0.2, 1);
}
```

Then append to the existing reduced-motion block at the end of the file
(`landing.css:3779–3797`):

```css
  ::view-transition-old(root),
  ::view-transition-new(root) {
    animation: none !important;
  }
```

Notes for the executor:

- The timing function is written literally because view-transition pseudo
  elements inherit from the document element but are not worth risking a
  custom-property resolution on; it is exactly the same curve as `--ease`.
- `is-theme-swapping` also stops the segmented switch's indicator from sliding
  on its own inside the snapshot; its final position is captured directly.
- Do not debounce repeated clicks. If a second flip starts during a transition,
  `startViewTransition` skips the old one; the `finished` promise is rejected,
  which the two-argument `.then(done, done)` already handles, and the class is
  removed.

## Repo conventions to follow

- Scripts live in `docs/src/scripts/` and are imported from Astro component
  scripts; `docs/src/scripts/switch-indicator.ts` is the exemplar (`initSwitchIndicator`
  imported by `ThemeSwitch.astro`).
- Theme state is owned by `document.documentElement.dataset.theme` and the
  storage key `starlight-theme`; do not introduce a second source of truth.
- `--ease` / `--dur` live in `docs/src/styles/landing.css:64–65`; the crossfade
  curve matches `--ease`.
- Both controls observe `data-theme`, so the helper only replaces the write, not
  the observers.

## Steps

1. Create `docs/src/scripts/theme-transition.ts` with the helper above.
2. `docs/src/components/HeaderPreferences.astro`: import the helper and wrap the
   theme write in `commitTheme`.
3. `docs/src/components/ThemeSwitch.astro`: import the helper and wrap
   `paint(theme)` in `commitTheme`.
4. `docs/src/styles/landing.css`: add the `.is-theme-swapping` guard and the
   `::view-transition` duration/curve; add the reduced-motion override.
5. Nothing else — the head bootstrap in `LandingPage.astro:164–180` must keep
   setting the first theme before paint without any transition.

## Boundaries

- Do NOT change the storage key, the head bootstrap, or the `data-theme`
  contract.
- Do NOT add a circular reveal, shader, or per-element animation; this is one
  crossfade.
- Do NOT animate on first paint or on any non-user theme source.
- Do NOT remove the `prefers-reduced-motion` fallback.
- If the scripts at the cited lines do not match commit `2c3cef3`, STOP and
  report.

## Verification

- **Mechanical**: `npm run docs:build` must pass (the helper is a `.ts` module
  bundled by Astro; the build is the type/bundle gate). Optionally
  `npm run docs:build && npm run test:docs`.
- **Feel check**: `npm run docs:dev`, open the landing page:
  - Click the header theme toggle: the whole page crossfades over ~200 ms; there
    is no moment where the new frame is still old-coloured, and no second
    colour transition after the fade.
  - Click it four times quickly: the page ends in the theme the button's final
    state says it should, and `document.documentElement.classList` does not
    contain `is-theme-swapping` afterwards.
  - Scroll so the header is in its island state, then flip: the island must not
    lag behind the crossfade (the swap guard covers its 460 ms background
    transition).
  - At a 390 px viewport, open the menu and use the segmented theme switch: the
    menu and the page crossfade together, and the active chip is already in its
    new segment at the end of the fade.
  - Enable `prefers-reduced-motion: reduce`: the flip is instant, with no
    crossfade and no class left on `<html>`.
  - In a browser without `document.startViewTransition`, the flip is instant and
    the console is clean.
- **Screenshot**: not useful for a transient crossfade; verify the end state in
  both themes at 1440 px (one screenshot each is optional).
- **Done when**: both theme controls crossfade through the helper, reduced motion
  and unsupported browsers stay instant, and no transition continues after the
  snapshot.
