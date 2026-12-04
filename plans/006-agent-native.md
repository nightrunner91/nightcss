# NightCSS — agent-native positioning and plan

- **Status:** in progress — Phases 0–3 implemented; Phase 4 waits on real pages. `nightcss-check@0.1.0` ships as an alpha through its own tag-triggered workflow.
- **Date:** 2026-12-04
- **Scope:** product analysis, competitor comparison, execution plan
- **Product:** NightCSS — zero-build CSS foundation (tokens, reset/base, layout primitives, utilities)

---

## 0. Shared understanding

- **Positioning:** NightCSS is an **agent-native CSS foundation for greenfield pages**, not another component framework.
- **Buyer:** a developer who starts projects with an AI agent and wants clean, logical CSS as the output.
- **Promise:** “Clean CSS, even when an agent writes it” — enforced by a contract and a checker, not by hope.
- **Agent artifacts:** `SKILL.md`, `llms.txt`, an `AGENTS.md` snippet, and a separate `nightcss-check` CLI. MCP is deferred.
- **CSS layer stays as is:** tokens, reset, base, layout primitives, utilities. No component recipes.
- **Checker:** validates CSS and built HTML. Errors fail; warnings do not; `--strict` promotes warnings. Property order is a warning by default.
- **Landing and docs:** keep the visual language; add the agent story, a “Why now” proof strip, an agent workflow section, and a future showcase. EN + RU.
- **Showcase:** public landing section reserved for future real projects; internal fixtures exist only for checker tests.
- **Out of MVP:** refactoring arbitrary existing CSS, MCP, new components, redesign, CSS API changes.

---

## 1. Product analysis

### 1.1 Current state

NightCSS is a small zero-build CSS foundation: cascade layers, `--nc-*` tokens, reset/base, layout primitives, utility classes, an optional Sass package, bilingual docs, and a strong custom landing page. It has real engineering discipline: size tests, layer-order tests, an API snapshot, and docs that dogfood the framework.

### 1.2 Core contradiction

The product currently says two different things:

1. “A design system in a single CSS file” — promises a design system.
2. “Between a reset and a framework” — in practice it is a foundation, not a component system.

For the new audience, the second statement is more honest and stronger. An agent does not need a “design system”; it needs a **small vocabulary and a checkable contract**.

### 1.3 New thesis and positioning

> Agents are good at following explicit, checkable rules and bad at guessing taste. NightCSS encodes taste as a small vocabulary + a contract + a checker.

Positioning:

- **Category:** agent-native CSS foundation.
- **Hero:** “The CSS foundation for agent-built pages.”
- **Support:** “Clean CSS, even when an agent writes it.”
- **Proof strip:** “Agent rules are prose. NightCSS is a check.”

### 1.4 What changes

- **Emphasis:** from “another CSS framework” to “the foundation for agent-built pages”.
- **Documentation:** human-first plus a machine-readable layer (`llms.txt`, skill, AGENTS snippet).
- **Verification:** `nightcss-check` turns ideology into an enforceable contract.
- **Landing:** agent workflow, before/after, future showcase.
- **Docs:** a dedicated agent page and a “Why now” section with verified facts.

### 1.5 What does not change

- CSS API, tokens, layers, utilities, layout primitives.
- Zero-build and zero runtime JavaScript.
- Visual language of the landing and docs.
- No components, no recipes, no “cards out of the box”.

### 1.6 Risks

1. **Category collapse.** “Another tiny CSS framework with an AI sticker” is the default reading. Reproducible artifacts matter more than slogans.
2. **The checker is easy to copy.** The moat is the contract + docs + habit of running the check, not the linter itself.
3. **Agents ignore the skill.** The checker is the backstop; “we asked nicely” is not a strategy.
4. **Over-strictness kills adoption.** Errors fail; warnings do not; utility thresholds are configurable.
5. **Tailwind bias in models.** Compliance will not be 100%. The promise must be “checkable and fixable”, not “perfect every time”.
6. **Single maintainer.** Keep the MVP narrow: contract, checker, docs, landing; defer MCP and refactoring.

---

## 2. Competitor comparison

State as of December 2026. Key claims verified against primary sources; links are in section 5.

| Project | Model | Agent artifacts | Enforced contract | Implication for NightCSS |
|---|---|---|---|---|
| **Tailwind CSS v4** | utility-first compiler | no official MCP found; community skills; request for official skills in discussion #19594 | no built-in CSS contract | huge ecosystem, but utility soup is its native format |
| **Pico CSS** | semantic / classless | none | none | archived in October 2026; the semantic-minimal slot is vacant |
| **Open Props** | tokens only | none | none | tokens without semantics or layout |
| **Every Layout** | paid book + primitives | none | none | proves the value of a layout vocabulary, but is not an installable product |
| **DaisyUI** | Tailwind plugin + components | MCP, skills, `llms.txt` | no build-failing CSS contract | agent artifacts are table stakes, but it is Tailwind-coupled |
| **shadcn/ui** | component registry | MCP, skills, `llms.txt` | registry validation, not a CSS contract | components, not a foundation |
| **Bootstrap** | full toolkit | none | none | heavy, JS-coupled, not agent-native |
| **ai2.design** | agent-native design system, 51 components | positioned for models | no public CSS contract | component-first and shadcn-compatible; not a foundation |
| **NightCSS** | tokens + reset/base + layout + utilities | planned: skill, `llms.txt`, AGENTS, check | planned: `nightcss-check` | the only combination of semantic-minimal + tokens + layout + contract + check |

### 2.1 The real gap

- **Nobody positions a build-failing CSS contract as the product.** `AGENTS.md`, `llms.txt`, skills, and MCP are context. They do not fail a build when an agent invents `gap-13` or `color: var(--brand-primary)`.
- **Semantic-minimal + tokens + layout + agent layer is an empty intersection.** Pico is archived; Open Props is tokens only; DaisyUI and shadcn are component-first and Tailwind-coupled.
- **Nobody optimizes for diff readability.** The market optimizes generation: tokens, components, installation. Almost nobody measures reviewability.
- **Layout primitives are missing from agent tooling.** Agents reinvent flex/grid wrappers; `stack`, `cluster`, `sidebar`, `switcher`, `cover`, `frame`, and `grid` are a ready vocabulary.

### 2.2 What not to claim

- “First”, “only”, “better than Tailwind” — without evidence.
- “50–80% token savings” — not confirmed.
- “Every agent will follow” — only “the contract is checkable and deviations are caught”.
- “Replaces a design system” — no, it is a foundation.

### 2.3 Verification notes

- **Confirmed:** Pico is archived; DaisyUI and shadcn ship MCP, skills, and `llms.txt`; `AGENTS.md` has 60k+ projects under AAIF/Linux Foundation; Agent Skills became an open standard in December 2025 and was donated to AAIF in October 2026; the Builder.io quote “prose always loses to code” is real.
- **Corrected:** Stack Overflow 2025 trust is **33%**, not 29% (29% was the “somewhat trust” band). The 84% / 66% / 45% figures are confirmed.
- **Unconfirmed:** TPX’s “50–80% token savings vs Tailwind” claim was not found on the site. Do not use it.
- **Caveat:** no official Tailwind MCP was found, but a negative cannot be proven from public pages; phrase it as “no official MCP found”, not “does not exist”.

---

## 3. Plan

### Phase 0 — Contract and agent artifacts

**Outcome:** one source of truth that the skill, AGENTS snippet, and docs all reference.

- `agent/contract.md` — 10 rules + property order + good/bad examples.
- `agent/SKILL.md` — frontmatter, workflow, links to docs, mandatory `nightcss-check`.
- `agent/AGENTS.md` — short pointer to the contract and the check.
- `llms.txt` — curated index: getting started, tokens, layout, utilities, agents, check.
- README — “For AI agents” block in EN and RU.

**The 10 contract rules:**

1. Semantic HTML before classes.
2. Tokens before raw values.
3. Layout primitives before custom layout CSS.
4. Utilities for one-off adjustments, not as a design system.
5. A repeated pattern becomes a semantic class in component CSS.
6. One class per component; no IDs, deep nesting, or `!important`.
7. Mobile-first; breakpoints and scales from NightCSS.
8. Accessibility is part of “done”.
9. Small diffs: do not touch unrelated code.
10. Run `nightcss-check` before finishing.

**Property order** (warning by default, error in `--strict`):

| Group | Properties |
|---|---|
| 1. Position | `position`, `top/right/bottom/left`, `float`, `z-index` |
| 2. Type | `display`, flex/grid properties, `gap`, `justify-*`, `align-*` |
| 3. Size and spacing | `width/min/max`, `height/min/max`, `margin`, `padding` |
| 4. Borders | `border`, `outline`, `border-radius`, `overflow` |
| 5. Appearance | `background-*`, `opacity`, `box-shadow`, `object-fit` |
| 6. Text | `color`, `font-*`, `line-height`, `letter-spacing`, `text-*`, `white-space` |
| 7. Motion | `cursor`, `transition`, `transform`, `animation` |

Inside groups, go clockwise (`top → right → bottom → left`). `text-style` is not a real CSS property; map it to `text-decoration`, `text-transform`, `font-variant`, and similar.

**Acceptance:** skill, AGENTS, and `llms.txt` do not contradict the contract; all links work.

---

### Phase 1 — `nightcss-check` MVP

**Outcome:** a CLI that catches slop in CSS and built HTML.

- Separate package `nightcss-check`; the CSS package stays zero-dependency.
- CSS parser: `csstree` or equivalent; HTML: `parse5`.
- Input: CSS files + `dist/**/*.html`; `--html <path>` for a targeted check.
- Output: human-readable report + `--json`; exit code 1 on errors.

**Errors:**

- unknown or invented CSS properties and values;
- `!important`;
- raw colors outside token files;
- new `@layer` or bypassing layer order;
- inline `style` except `--*` knobs;
- classes that look like NightCSS utilities but are not in the API.

**Warnings:**

- more than 6 utilities per element (configurable);
- div soup and missing landmarks;
- magic numbers outside scales;
- component CSS without `--nc-*` tokens;
- property-order violations.

**Config:** `.nightcssrc.json` — rules, thresholds, ignore globs, token files. `--strict` promotes warnings to errors.

**Tests:** fixture corpus `tests/fixtures/agent-page/{sloppy,clean}`; seeded violations; the clean fixture passes; run against the built NightCSS docs to catch false positives.

**Acceptance:** every seeded violation is caught with a precise message; the clean fixture passes; `--strict` fails on warnings.

---

### Phase 2 — Docs and landing

**Outcome:** the new story without a redesign.

- New page `/agents/` in EN and RU:
  - why an agent-native foundation;
  - installing the skill and `AGENTS.md`;
  - the contract;
  - property order;
  - `nightcss-check`;
  - “Why now” with verified facts and links.
- Sidebar: an “Agent Workflow” group or an “AI Agents” item under Start Here.
- Landing:
  - hero kicker “For agent-built pages”;
  - title “The CSS foundation for agent-built pages.”;
  - lede “Clean CSS, even when an agent writes it.”;
  - “Why now” strip: 84% use AI / 66% get “almost right” code; 60k+ projects have an `AGENTS.md`, but it is prose, not a check; the semantic-minimal CSS framework is archived. Conclusion: “Agent rules are prose. NightCSS is a check.”;
  - “Agent workflow” section: terminal `npx nightcss-check`, before/after diff, link to docs;
  - “Showcase” section: future real projects, no fake logos or testimonials.
- README: short “For AI agents” block.
- `llms.txt` in docs and in the npm package.

**Acceptance:** build passes, axe passes, one 1440px screenshot per AGENTS.md; the visual style is intact; every fact has a source link.

---

### Phase 3 — Fixtures and showcase placeholder

- Internal fixtures for checker tests (not public).
- Public Showcase section with three slots for future real projects: “Built with NightCSS and an agent — first projects coming”.
- No invented cases, numbers, or logos.

---

### Phase 4 — Real showcase and hypothesis validation

When real landing pages exist:

- 3 pages, each in two conditions: baseline agent without NightCSS and agent with skill + checker.
- Metrics: zero hard violations, utility density, token coverage, CSS/HTML size, axe, and a human “would I merge this?” rating from 1 to 5.
- Publish in `/showcase` with before/after and diff.
- MCP only if real user demand appears.

---

### File map

```text
agent/
  contract.md
  SKILL.md
  AGENTS.md
llms.txt
packages/nightcss-check/
  package.json
  bin/nightcss-check.mjs
  src/
  test/
tests/fixtures/agent-page/
  sloppy/
  clean/
docs/src/content/docs/agents.mdx
docs/src/content/docs/ru/agents.mdx
docs/src/data/landing.ts
docs/src/components/LandingPage.astro
README.md
```

### Default thresholds and behavior

- Utility density: **6 per element** (configurable).
- Property order: **warning**, error in `--strict`.
- Raw colors: error outside files listed in `tokenFiles`.
- Unknown NightCSS-like classes: error; user-defined classes are ignored.
- Inline `style`: allowed only for `--*` knobs.
- Exit code: 1 on errors; 0 on warnings unless `--strict`.

---

## 4. Open questions

1. ~~Package name `nightcss-check`, skill name `nightcss`~~ — confirmed.
2. ~~Default utility threshold 6 per element~~ — confirmed.
3. ~~One `/agents/` page with a property-order section, or a separate `/css-style/` page?~~ — one `/agents/` page.
4. ~~Publish an alpha after Phase 2, or run locally first?~~ — publish `0.1.0` as an alpha through `.github/workflows/publish-checker.yml`, triggered by a `nightcss-check-v*` tag. The checker stays outside npm workspaces and versions independently of the CSS package.

---

## 5. Sources

- Pico CSS repository (archived): https://github.com/picocss/pico
- DaisyUI MCP: https://daisyui.com/docs/mcp/ — skill: https://daisyui.com/docs/skill/ — `llms.txt`: https://daisyui.com/llms.txt
- shadcn/ui MCP: https://ui.shadcn.com/docs/mcp — skills: https://ui.shadcn.com/docs/skills — `llms.txt`: https://ui.shadcn.com/llms.txt
- AGENTS.md: https://agents.md/
- Agent Skills announcement: https://www.anthropic.com/news/skills
- Agent Skills open standard: https://claude.com/blog/organization-skills-and-directory
- Agent Skills donation to AAIF: https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation
- Builder.io, “How to Make AI Agents Follow Your Design System”: https://www.builder.io/blog/how-to-make-ai-agents-follow-your-design-system
- Stack Overflow 2025 Developer Survey, AI: https://survey.stackoverflow.co/2025/ai
- ai2.design: https://ai2.design/ — rationale: https://ai2.design/blog/why-agent-native
- Tailwind discussion #19594: https://github.com/tailwindlabs/tailwindcss/discussions/19594
- lyse: https://github.com/lyse-labs/lyse
- ds-drift: https://github.com/JDebDesign/ds-drift
- Open Props: https://open-props.style/
- Every Layout: https://every-layout.dev/
- Water.css: https://watercss.kognise.dev/
- MVP.css: https://andybrewer.github.io/mvp/
- Beer CSS: https://beercss.com/
- DaisyUI: https://daisyui.com/
- shadcn/ui: https://ui.shadcn.com/
- Tailwind CSS: https://tailwindcss.com/
- Bootstrap: https://getbootstrap.com/
