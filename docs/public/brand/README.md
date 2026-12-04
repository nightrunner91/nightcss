# NightCSS brand assets

The Eclipse mark: a 15/54 crescent cut from a 54-unit disc, opening at 28°, with
tips filleted at 1.8 units. One path with a transparent cut, so it sits on any
surface without a halo. The wordmark is Geist Medium 500 outlined to paths — do
not retype it.

## Files

| File | Use |
| --- | --- |
| `mark.svg` | Mark in accent blue, transparent background |
| `mark-night.svg` | Mark in night accent (`#5AB9FC`) for dark surfaces |
| `mark-mono.svg` | Mark in `currentColor`; inherits the CSS colour when inlined |
| `badge.svg` | Social avatar / app tile |
| `favicon.svg` | Favicon source; thicker cut, tuned for 16px |
| `lockup-horizontal.svg` | Mark + wordmark, light surfaces |
| `lockup-horizontal-dark.svg` | Mark + wordmark, dark surfaces |
| `lockup-horizontal-mono.svg` | Single-colour horizontal lockup |
| `lockup-stacked.svg` | Stacked lockup, light surfaces |
| `lockup-stacked-dark.svg` | Stacked lockup, dark surfaces |
| `preview.html` | Size and contrast sheet; not linked from the site |

## Palette

| Token | Value |
| --- | --- |
| Night | `#0A0D14` |
| Moonlight | `#E9EDF3` |
| Accent (light) | `#1C46B8` |
| Accent (dark) | `#5AB9FC` |

## Usage

- Keep clear space around the lockup of at least the mark's stroke width.
- Minimum widths: 96px for the horizontal lockup, 64px for the stacked lockup,
  16px for the favicon tile.
- Use the dark lockup on night surfaces; do not recolour the accent.
- Do not stretch, outline, add shadows, or set the wordmark in a different face.
- `preview.html` is the reference for optical size; open it locally to check
  a new placement.
