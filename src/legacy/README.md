# Legacy reference (not shipped)

This directory is a snapshot of the CSS core from the archived
[`nightvue`](https://github.com/nightrunner91/nightvue) project, kept as a
reference while NightCSS is built. It is **not** part of the published package
and is not bundled into `dist/`.

The original used Sass (`@import`, `map-get`, `lighten`, `mix`, `!important`
everywhere). NightCSS rewrites this as plain CSS with custom properties,
`@layer`, `oklch()`/`color-mix()`, and a modern reset.
