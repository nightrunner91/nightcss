# NightCSS brand assets

The Eclipse mark: a 15/54 crescent cut from a 54-unit disc, opening at 28°, with
tips filleted at 1.8 units, inset in a rounded-square tile (radius 14/64). The
tile carries the accent; the crescent carries the accent ink, so the mark keeps
its volume on light and dark surfaces. The wordmark is Geist Medium 500 outlined
to paths — do not retype it.

## Files

| File | Use |
| --- | --- |
| `mark.svg` | Mark on the light accent, for light surfaces and avatars |
| `mark-night.svg` | Mark on the night accent (`#5AB9FC`), for dark surfaces |
| `mark-mono.svg` | `currentColor` tile with a cut-out crescent; inherits the CSS colour |
| `favicon.svg` | Favicon source; thicker crescent and fillet, tuned for 16px |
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

- Keep clear space around the mark and the lockups of at least the tile's
  corner radius (14/64 of its width).
- Minimum widths: 96px for the horizontal lockup, 64px for the stacked lockup,
  24px for the mark, 16px for the favicon.
- Use the dark lockup on night surfaces; do not recolour the accent.
- Do not stretch, round the tile further, add shadows, or set the wordmark in a
  different face.
- `preview.html` is the reference for optical size; open it locally to check
  a new placement.
