# Budget Tracker

Spend against a budget limit with a warning tick, expected-pace marker, projection, and pace state.

## When to use

- Use it for a period budget (day, month, campaign) where pacing matters, not just totals.
- Do not use it for task progress (use Progress) or a single-day glance (use Spend Meter).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `Agent budget` | Row title |
| `spent` | `number` | — | Amount spent, same unit as `limit` |
| `limit` | `number` | — | Period budget (meter maximum) |
| `elapsedPercent` | `number` | `50` | Fraction of the period elapsed, 0–100 |
| `periodLabel` | `string` | — | Secondary caption |
| `warningAt` | `number` | `80` | Percent where the bar turns amber |
| `formatValue` | `(value: number) => string` | `$ USD` | Amount formatter |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain for embedding |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density |

## Variants

- `variant="plain"` drops the card chrome inside another surface.
- Pace state (ahead / on pace / under / over) is derived, not a prop.

## Accessibility

- Exposes `role="meter"` with `aria-valuenow`, `aria-valuemax`, `aria-label`, and `aria-valuetext` including pace.
- Ticks are decorative (`aria-hidden`); the marker meaning is restated in text below the bar.
- Width transitions collapse under `prefers-reduced-motion`.

## Motion

- The meter fill tweens its width over `--duration-layout` (`--ease-smooth`) and both pace markers transition their position.
- Spend, percent, remaining, projection and delta re-pop when their value changes (`s02-pop-in`, keyed); the stat cells enter with one stagger.
- The fill tone carries meaning - brand on pace, amber near the limit, rose over - and the badge always prints the pace word beside a matching dot.
- `prefers-reduced-motion` collapses transitions to the end state.

## Do / Don't

- Do pass an honest `elapsedPercent`; projection is only as good as the elapsed fraction.
- Don't convey pace by colour alone — the badge always names it.
