# 001 — Stop the footer wave rebuilding its path every frame

- **Status**: DONE
- **Commit**: 2c3cef3
- **Severity**: HIGH
- **Category**: Performance
- **Estimated scope**: 1 file, one script block replaced (`docs/src/components/LandingPage.astro`, ~80 lines)

## Problem

The closing wave is an inline SVG whose sine outline is rebuilt by JavaScript on
every animation frame. The loop lives in
`docs/src/components/LandingPage.astro:1091–1169`:

```js
      /* The pen's wave loop, unchanged: one point per pixel, the sine centered
         in the svg, the path filled down to the bottom edge, the phase stepped
         four pixels a frame. It rests off screen and under reduced motion. */
      const waveSvg = document.querySelector(".closing-wave-svg");
      const wavePathEl = document.querySelector(".closing-wave-path");
      if (
        waveSvg instanceof SVGSVGElement &&
        wavePathEl instanceof SVGPathElement
      ) {
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const waveHeight = 60;
        const frequency = 200;
        const speed = 4 / 3;
        let width = 0;
        let height = 0;
        let tick = 0;
        let frame = 0;

        const paintWave = () => {
          let d = "M";
          for (let x = 0; x <= width; x += 1) {
            const y =
              height / 2 + waveHeight * Math.sin((x + tick) / frequency);
            d += `${x === 0 ? "" : " L"}${x},${y.toFixed(1)}`;
          }
          wavePathEl.setAttribute(
            "d",
            `${d}L${width},${height} L0,${height} Z`,
          );
          tick += speed;
        };

        const measure = () => {
          width = waveSvg.clientWidth;
          height = waveSvg.clientHeight;
        };

        const tickWave = () => {
          paintWave();
          frame = window.requestAnimationFrame(tickWave);
        };

        const startWave = () => {
          if (frame || motion.matches) return;
          measure();
          frame = window.requestAnimationFrame(tickWave);
        };

        const stopWave = () => {
          window.cancelAnimationFrame(frame);
          frame = 0;
        };

        measure();
        paintWave();

        if ("IntersectionObserver" in window) {
          const watcher = new IntersectionObserver(
            (entries) => {
              if (entries.some((entry) => entry.isIntersecting)) startWave();
              else stopWave();
            },
            { rootMargin: "200px 0px" },
          );
          watcher.observe(waveSvg);
        } else {
          startWave();
        }

        window.addEventListener("resize", () => {
          measure();
          if (!frame) paintWave();
        });

        motion.addEventListener("change", () => {
          if (motion.matches) stopWave();
          else startWave();
        });
      }
```

Why this is expensive:

- At 1440 px the `for` loop emits **1441 points** and concatenates a **~10 KB
  string** on every frame; `setAttribute("d", …)` then makes the browser
  re-parse the path and repaint a band up to 1440 × 780 px filled with a
  rotated `<pattern>` (`.closing-wave` in `docs/src/styles/landing.css:3143–3162`).
- `tick += speed` is **per frame, not per second**. On a 120 Hz display the
  wave drifts twice as fast as on 60 Hz, so the design has no reliable speed.
- The loop runs on phones as well; `lib.js`'s phone gating does not apply here
  because the moments system is not used on this page.

**Do not "fix" this by putting a CSS `transform: translateX()` on the wave.**
The fill is a `userSpaceOnUse` pattern (`#wave-stripes`,
`docs/src/components/LandingPage.astro:798–812`), so transforming the element
drags the hatching along with the wave, and a 15.7 s loop would snap the
diagonal stripes back by ~56 px. The fix below keeps the exact same look.

## Target

Replace the whole block above with this one. Four changes: the phase follows
elapsed time, the loop repaints at 30 fps, the outline is sampled every 4 px,
and the last point is pinned to the right edge.

```js
      /* The pen's wave loop: one point every four pixels, a steady 80 px/s of
         phase, painted at 30 fps. The phase follows elapsed time, so a 120 Hz
         screen drifts at the same speed as a 60 Hz one. */
      const waveSvg = document.querySelector(".closing-wave-svg");
      const wavePathEl = document.querySelector(".closing-wave-path");
      if (
        waveSvg instanceof SVGSVGElement &&
        wavePathEl instanceof SVGPathElement
      ) {
        const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
        const waveHeight = 60;
        const frequency = 200;
        const speed = 80; // px of phase per second
        const sample = 4; // one path point every 4 px across the width
        const frameMs = 1000 / 30; // a slow decorative drift does not need 60 fps
        const period = 2 * Math.PI * frequency;
        let width = 0;
        let height = 0;
        let phase = 0;
        let last = 0;
        let frame = 0;

        const paintWave = () => {
          let d = "M";
          for (let x = 0; x <= width; x += sample) {
            const y = height / 2 + waveHeight * Math.sin((x + phase) / frequency);
            d += `${x === 0 ? "" : " L"}${x},${y.toFixed(1)}`;
          }
          const edgeY =
            height / 2 + waveHeight * Math.sin((width + phase) / frequency);
          wavePathEl.setAttribute(
            "d",
            `${d} L${width},${edgeY.toFixed(1)} L${width},${height} L0,${height} Z`,
          );
        };

        const measure = () => {
          width = waveSvg.clientWidth;
          height = waveSvg.clientHeight;
        };

        const tickWave = (now) => {
          frame = window.requestAnimationFrame(tickWave);
          if (now - last < frameMs) return;
          /* Clamp the step so a tab that was hidden for a while does not jump. */
          const elapsed = last ? Math.min(now - last, 100) : frameMs;
          last = now;
          phase = (phase + (speed * elapsed) / 1000) % period;
          paintWave();
        };

        const startWave = () => {
          if (frame || motion.matches) return;
          measure();
          paintWave();
          last = 0;
          frame = window.requestAnimationFrame(tickWave);
        };

        const stopWave = () => {
          window.cancelAnimationFrame(frame);
          frame = 0;
          last = 0;
        };

        measure();
        paintWave();

        if ("IntersectionObserver" in window) {
          const watcher = new IntersectionObserver(
            (entries) => {
              if (entries.some((entry) => entry.isIntersecting)) startWave();
              else stopWave();
            },
            { rootMargin: "200px 0px" },
          );
          watcher.observe(waveSvg);
        } else {
          startWave();
        }

        window.addEventListener("resize", () => {
          measure();
          if (!frame) paintWave();
        });

        motion.addEventListener("change", () => {
          if (motion.matches) stopWave();
          else startWave();
        });
      }
```

The wave must look identical: same amplitude 60, same wavelength
`2π × 200 ≈ 1257 px`, same 80 px/s phase speed that the 60 Hz version had.

## Repo conventions to follow

- This is an unlayered landing-page script inside the component; keep the
  comment style that explains *why* a number is what it is.
- The existing once-only observer in `docs/src/components/LandingPage.astro:1046–1062`
  is the pattern for IntersectionObserver code in this file.
- Reduced motion is already honoured in this block (`motion.matches`); keep it.
- No new files, no dependencies, no build tooling.

## Steps

1. In `docs/src/components/LandingPage.astro`, replace lines 1091–1169 (the
   comment `/* The pen's wave loop, unchanged … */` through the closing `}` of
   the `if` block) with the target block above.
2. Do not change `docs/src/styles/landing.css`, the SVG markup, the pattern, or
   the wave opacity.

## Boundaries

- Do NOT touch the moments assets in `docs/public/assets/moments/`.
- Do NOT change the amplitude, frequency, colour, height, or opacity of the wave.
- Do NOT convert the wave to a CSS transform (see the note in **Problem**).
- Do NOT add `will-change` or a new layer.
- If the code you find does not match the excerpt (drift since commit `2c3cef3`),
  STOP and report instead of improvising.

## Verification

- **Mechanical**: `npm run docs:build` — the Astro build must succeed with no
  new warnings. (`npm run lint` only covers `src/**/*.css`, not the landing
  styles or scripts.)
- **Feel check**: run `npm run docs:dev`, open `http://localhost:4321/nightcss/`,
  scroll to the footer, and confirm:
  - The wave drifts continuously and the bottom edge stays filled; there is no
    gap or kink at the right edge after the 4 px sampling change.
  - With DevTools → Performance, record ~5 s with the footer in view: the
    scripting/paint cost per frame should be markedly lower than before and the
    paint count should sit near 30/s, not 60/s.
  - The speed is the same as it was on a 60 Hz screen. If you have a 120 Hz
    display, the wave must no longer run twice as fast.
  - Switch the page background tab away for ~10 s and return: the wave resumes
    smoothly instead of jumping a large distance.
  - Enable `prefers-reduced-motion: reduce` in DevTools → Rendering: the wave
    stays a single static frame.
- **Screenshot**: one at 1440 px of the footer (`#close`) before and after; the
  silhouette must be visually identical.
- **Done when**: the build passes, the wave looks the same at 1440 px, and its
  paint cadence is capped around 30 fps.
