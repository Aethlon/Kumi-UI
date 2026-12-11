# Coverage Bar

Test coverage bar with a threshold tick. Coverage at or above the threshold reads emerald, within 20 points below it amber, and lower rose.

## When to use

- Use it for one coverage number in CI summaries, PR checks, and quality gates.
- Do not use it for per-file breakdowns (use Coverage Card) or generic task progress (use Progress).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Test coverage"` | Row title |
| `percent` | `number` | — | Coverage percent, clamped to 0–100 |
| `coveredLines` | `number` | — | Covered lines, shown with `totalLines` |
| `totalLines` | `number` | — | Total lines, shown with `coveredLines` |
| `threshold` | `number` | `80` | Percent that reads as healthy |
| `className` | string | — | Merged after the component classes |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain for embedding in rows |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density of the container |

## Variants

- `variant="plain"` drops the card chrome so the bar can sit inside another surface.
- `size` adjusts density only; meter semantics are identical at every size.

## Accessibility

- Exposes `role="meter"` with `aria-valuemin/max/now`, `aria-label`, and a human-readable `aria-valuetext` including the threshold.
- The threshold tick is decorative (`aria-hidden`); pass/fail is restated in text.
- Width transitions collapse under `prefers-reduced-motion`.
- Numerals use `font-dotmatrix` with tabular numbers.

## Do / Don't

- Do pass `coveredLines`/`totalLines` when you have them; counts read better than a bare percent.
- Don't convey below-threshold state by colour alone.

## Motion & interaction

The fill tweens width (300-500ms smooth) and tone colors transition; the percent readout crossfades on change. Root exposes data-percent and data-tone. All motion is eased tweens only and collapses to the instant end state under prefers-reduced-motion. The example autoplays its primary state change on a calm 2.6s loop, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.
