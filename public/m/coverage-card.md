# Coverage Card

Coverage card with an overall percent (derived from line counts or the file average when omitted) and per-file coverage bars. Files at or above the threshold read emerald, within 20 points below it amber, and lower rose.

## When to use

- Use it when a PR or CI run needs a per-file breakdown, not just one number.
- Do not use it for a single coverage number (use Coverage Bar).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `"Test coverage"` | Card title |
| `percent` | `number` | derived | Overall percent; derived from lines, then file average |
| `coveredLines` | `number` | — | Overall covered lines, shown in the header |
| `totalLines` | `number` | — | Overall total lines, shown in the header |
| `files` | `{ name: string; percent: number }[]` | `[]` | Per-file rows |
| `threshold` | `number` | `80` | Percent that reads as healthy |
| `className` | string | — | Merged after the component classes |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain for embedding in rows |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density of the container |

## Variants

- `variant="plain"` drops the card chrome so the card can sit inside another surface.
- `size` adjusts density only; meter semantics are identical at every size.

## Accessibility

- The overall bar and each file bar expose `role="meter"` with distinct labels (`"<file> coverage"`).
- Every percent is printed as text; tone is never the only signal.
- Bar transitions collapse under `prefers-reduced-motion`.
- File names and percents use `font-dotmatrix` with tabular numbers.

## Do / Don't

- Do sort files worst-first in PR contexts so gaps surface immediately.
- Don't list hundreds of files; show the relevant subset and link to the full report.

## Motion & interaction

Overall and per-file fills tween width/tone; file rows cascade in once on mount. Root exposes data-percent and data-tone. All motion is eased tweens only and collapses to the instant end state under prefers-reduced-motion. The example autoplays its primary state change on a calm 2.6s loop, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.
