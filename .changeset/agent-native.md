---
'nightcss': minor
---

Add the agent-native layer: an installable skill, the contract, an `AGENTS.md`
snippet, `llms.txt`, and a separate `nightcss-check` package.

The CSS API is unchanged. Agents get a small vocabulary — tokens, layout
primitives, utilities — and an enforceable contract: semantic HTML, `--nc-*`
tokens, no `!important` or utility soup, and a declaration order that goes from
general to specific. `nightcss-check` reads CSS and built HTML, fails on hard
errors, and reports taste problems as warnings.

The base and reset declarations were reordered to follow that contract. No
selector, token, or computed value changed.
