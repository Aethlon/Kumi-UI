# Size Meter

Bundle size meter that compares a current size against a budget. The bar stays brand-toned under the warning threshold, turns amber near it, and rose only when the budget is exceeded.

## When to use

- Use it for one measured size against a limit (bundle budget, asset weight, payload cap).
- Do not use it for spend (use Budget Bar) or for a multi-file breakdown (use Bundle Size Card).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `"Bundle size"` | Row title |
| `size` | `number` | — | Current size, same unit as `budget` |
| `budget` | `number` | — | Size budget (meter maximum) |
| `unit` | `string` | `"KB"` | Unit suffix |
| `warningAt` | `number` | `80` | Percent where the bar turns amber |
| `className` | string | — | Merged after the component classes |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain for embedding in rows |

## Variants

- `variant="plain"` drops the card chrome so the meter can sit inside another surface.

## Accessibility

- Exposes `role="meter"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-label`, and a human-readable `aria-valuetext`.
- The warning tick is decorative (`aria-hidden`); state is restated in text ("OF BUDGET", "OVER BY …").
- Width transitions collapse under `prefers-reduced-motion`.
- Numerals use `font-dotmatrix` with tabular numbers.

## Do / Don't

- Do keep the unit consistent between `size` and `budget`.
- Don't convey over-budget by colour alone; the footer text always restates it.
