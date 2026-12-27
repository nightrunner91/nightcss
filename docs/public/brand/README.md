# NightCSS brand assets

The Halftone Eclipse mark: 91 dots on a transparent ground — a center dot plus
five concentric rings of 6, 12, 18, 24 and 30 dots, filling the 64-unit canvas
with half a unit of clear space. Rings are spaced 5.74 units apart. Dot radii
run from 0.75 to 2.82 units through a smoothstep field around a 20.23-unit cut
disc shifted 14.46 units toward the upper-right, leaving a lit crescent of large
discs and a shadow half of small points. There is no tile: `mark.svg` uses the
light accent, `mark-night.svg` the night accent, and `mark-mono.svg` inherits
`currentColor`. The wordmark is Geist Medium 500 outlined to paths — do not
retype it.

## Files

| File | Use |
| --- | --- |
| `mark.svg` | Transparent mark in light accent dots, for light surfaces and avatars |
| `mark-night.svg` | Transparent mark in the night accent (`#5AB9FC`), for dark surfaces |
| `mark-mono.svg` | Transparent `currentColor` dots; inherits the CSS colour |
| `favicon.svg` | Transparent favicon source; same dot grid filling the canvas |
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

- Keep clear space around the mark and the lockups of at least 1/8 of the
  mark's width.
- Minimum widths: 96px for the horizontal lockup, 64px for the stacked lockup,
  24px for the mark, 16px for the favicon.
- Use the dark lockup on night surfaces; do not recolour the accent.
- Do not add a backdrop or tile, stretch the mark, add shadows, or set the
  wordmark in a different face.
- `preview.html` is the reference for optical size; open it locally to check
  a new placement.
