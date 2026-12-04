# Animation plans — NightCSS landing

Written from commit `2c3cef3`. The audit that produced these plans found the
existing motion largely coherent (one `--ease` curve, one island curve, a
deliberate cascade stagger, direct-manipulation slider, global reduced-motion
handling); the plans below are the highest-leverage corrections and additions,
not a rewrite.

| # | Title | Severity | Category | Status |
| --- | --- | --- | --- | --- |
| [001](001-footer-wave-refresh-rate.md) | Stop the footer wave rebuilding its path every frame | HIGH | Performance | DONE |
| [002](002-size-bars-draw-in.md) | Let the size bars draw themselves once on entry | LOW | Missed opportunity | TODO |
| [003](003-mobile-menu-fade.md) | Fade the mobile menu instead of hard-cutting it | LOW | Missed opportunity | DONE |
| [004](004-popover-dialog-entrance.md) | Give the popover and the dialog an entrance | MEDIUM | Missed opportunity | TODO |
| [005](005-theme-crossfade.md) | Crossfade the page when the theme flips | LOW | Missed opportunity | TODO |

## Product plans

- [006](006-agent-native.md) — agent-native positioning, competitor comparison,
  and the contract/checker plan (in progress).

## Recommended order

1. **001** — the only cost you feel as jank; independent of everything else.
2. **002** — small, visible, no shared machinery.
3. **004** — one CSS technique (`@starting-style` + `allow-discrete`) reused for
   two surfaces; verify both in one pass.
4. **003** — same CSS technique as 004 on a different element; it can be
   reviewed immediately after 004.
5. **005** — the largest blast radius (global snapshot + a new module); land it
   last so a failure is easy to isolate.

## Dependencies

- **None** are hard dependencies; every plan can land alone.
- 003 and 004 share `@starting-style` / `transition-behavior: allow-discrete`
  and the same browser baseline; test them together if the supported-browser
  matrix matters.
- 005 touches the theme write path in both controls; do not split it across
  sessions, or one control can end up un-animated.
- 002 and 005 both edit the inline script in `LandingPage.astro` only in 002;
  005 edits two component scripts. No file conflicts between plans.

## Conventions used by all plans

- Source: `docs/src/styles/landing.css` (unlayered page CSS) and
  `docs/src/components/LandingPage.astro` (markup + one inline script).
- Motion tokens: `--ease: cubic-bezier(0.2, 0.8, 0.2, 1)`, `--dur: 180ms`,
  `--ease-island: cubic-bezier(0.32, 0.72, 0, 1)`, `--island-dur: 460ms`
  (`landing.css:64–70`).
- Reduced motion is handled globally at `landing.css:3779–3797`; plans that add
  JS-driven motion check `prefers-reduced-motion` explicitly.
- Visual verification follows `AGENTS.md`: one screenshot at 1440 px, a second
  at 390 px only for the responsive/mobile plan (003).
