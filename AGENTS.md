# AGENTS.md

Agent instructions for this repository. Follow these in every session.

## Visual verification

Do not screenshot everything at every breakpoint. This is slow and usually unnecessary.

- Default for a visual change: **one screenshot**, desktop **1440px**.
- Add a **second screenshot at 390px** only when the change touches responsive
  behavior: media queries, grid/flex layout, mobile navigation, or something
  explicitly mobile.
- **No screenshots** for non-visual changes: copy, docs text, tokens, or
  refactors that do not change rendered output.
- Do not sweep 1440/1024/768/390/320, dark theme, and both locales unless the
  user explicitly asks for a full visual audit.
- Prefer a build (or a single targeted check) over a full screenshot matrix.
  When the change is CSS-only but scoped, the build result plus one screenshot
  is enough.
