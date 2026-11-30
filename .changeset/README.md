# Changesets

This directory tracks unreleased changes. Every user-visible change to the
NightCSS API — classes, tokens, exports, or behaviour — needs a changeset.

```bash
npm run changeset
```

Pick the bump type and describe the change in the imperative mood. The release
workflow (`.github/workflows/release.yml`) turns merged changesets into a
version bump, a `CHANGELOG.md` entry, and a provenanced npm publish.

## Bump types

- **patch** — bug fixes and docs that do not change the output CSS or API.
- **minor** — additive classes, tokens, or exports.
- **major** — any removed or renamed class, token, export, or layer.

The public API is frozen as of `1.0.0`: class and token names are covered by
`tests/api-snapshot.json`, and `npm test` fails when the compiled output drifts
from that snapshot. Update the snapshot only for an intentional, semver-correct
change.
