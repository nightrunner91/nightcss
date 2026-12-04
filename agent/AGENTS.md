# NightCSS — paste this into your project's AGENTS.md

## CSS: NightCSS

This project uses NightCSS as its CSS foundation. Read the full contract before
writing styles:

- Contract: https://github.com/nightrunner91/nightcss/blob/main/agent/contract.md
- Getting started and agent workflow: https://nightcss.vercel.app/getting-started/#agents
- Tokens: https://nightcss.vercel.app/tokens/
- Layout primitives: https://nightcss.vercel.app/layout/

Rules that matter most:

1. Semantic HTML before classes. Use `header`, `nav`, `main`, `section`,
   `article`, `footer`; do not build the page out of `div`s.
2. Tokens before raw values. Colours, spacing, radii, shadows, and motion come
   from `--nc-*`. No hex, `rgb()`, or magic numbers in component CSS.
3. Layout primitives before custom layout. Use `container`, `stack`, `cluster`,
   `sidebar`, `switcher`, `cover`, `frame`, `grid`.
4. Utilities are for one-off adjustments. A repeated pattern becomes a semantic
   class in component CSS.
5. No `!important`, ID selectors, deep nesting, inline visual styles, or new
   `@layer` names.
6. Mobile-first, using the NightCSS breakpoints and scales.
7. Accessibility is part of done: landmarks, labels, alt text, visible focus.
8. Keep diffs small. Do not reformat or rename unrelated code.
9. Run `npx nightcss-check` before finishing. Install it once with
   `npm install -D nightcss-check`. Fix errors; read warnings.
10. In CI, run `npx nightcss-check --strict`.

Declaration order: position → type → size and spacing → borders → appearance →
text → motion. Inside a group, go clockwise: top → right → bottom → left.
Shorthands before longhands. Custom properties first.
