# NightCSS brand assets

The Halftone Eclipse mark: a center dot plus concentric rings of 6n dots on a
transparent ground. The full mark has five rings of 6, 12, 18, 24 and 30 dots
(91 total), filling the 64-unit canvas; rings are spaced 5.74 units apart. Dot
radii run from 0.75 to 2.82 units through a smoothstep field around a
20.23-unit cut disc shifted 14.46 units toward the upper-right, leaving a lit
crescent of large discs and a shadow half of small points. There is no tile.

The mark is drawn in four optical cuts so small placements stay legible. Each
cut uses the same polar grid and smoothstep field, scaled to the canvas with
fewer rings and proportionally larger dots:

| Cut | Rings | Dots | Use at |
| --- | --- | --- | --- |
| `mark-16` | 2 | 19 | 16–20px, favicon |
| `mark-24` | 3 | 37 | 24–32px, lockups |
| `mark-40` | 4 | 61 | 40–56px, header, docs title |
| `mark` | 5 | 91 | 64px and up |

Every cut has light, night and mono files. The light file uses `#1C46B8`, the
`-night` file uses `#5AB9FC`, and the `-mono` file inherits `currentColor`; for
example `mark-24.svg`, `mark-24-night.svg`, `mark-24-mono.svg`. The full cut
keeps the base names `mark.svg`, `mark-night.svg`, `mark-mono.svg`.
`favicon.svg` is the 16px cut in the light accent on a transparent ground. The
wordmark is Geist Medium 500 outlined to paths — do not retype it. Lockups
embed the three-ring cut so the mark stays legible at typical lockup widths.

## Files

| File | Use |
| --- | --- |
| `mark.svg`, `mark-night.svg`, `mark-mono.svg` | Full mark (5 rings, 91 dots), 64px and up |
| `mark-40.svg`, `mark-40-night.svg`, `mark-40-mono.svg` | 4-ring optical cut, 40–56px |
| `mark-24.svg`, `mark-24-night.svg`, `mark-24-mono.svg` | 3-ring optical cut, 24–32px |
| `mark-16.svg`, `mark-16-night.svg`, `mark-16-mono.svg` | 2-ring optical cut, 16–20px |
| `favicon.svg` | 16px optical cut in the light accent on a transparent ground |
| `lockup-horizontal.svg` | Mark + wordmark, light surfaces |
| `lockup-horizontal-dark.svg` | Mark + wordmark, dark surfaces |
| `lockup-horizontal-mono.svg` | Single-colour horizontal lockup |
| `lockup-stacked.svg` | Stacked lockup, light surfaces |
| `lockup-stacked-dark.svg` | Stacked lockup, dark surfaces |
| `lockup-stacked-mono.svg` | Single-colour stacked lockup |
| `preview.html` | Size and contrast sheet; not linked from the site |

## Palette

| Token | Value |
| --- | --- |
| Night | `#0A0D14` |
| Moonlight | `#E9EDF3` |
| Accent (light) | `#1C46B8` |
| Accent (dark) | `#5AB9FC` |

## Usage

- Choose the optical cut for the rendered size; do not scale the full mark
  below 64px.
- Keep clear space around the mark and the lockups of at least 1/8 of the
  mark's width.
- Minimum widths: 140px for the horizontal lockup, 96px for the stacked
  lockup, 16px for the mark and favicon.
- Use the dark lockup on night surfaces; do not recolour the accent.
- Do not add a backdrop or tile, stretch the mark, add shadows, or set the
  wordmark in a different face.
- `preview.html` is the reference for optical size; open it locally to check
  a new placement.
