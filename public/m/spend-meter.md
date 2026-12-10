# Spend Meter

Today's agent spend against a daily cap, with an hourly bucket chart and a day-over-day delta.

## When to use

- Use it for a compact "what have we spent today" readout.
- Do not use it for monthly budgets or pacing (use Budget Tracker).

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `todaySpend` | `number` | — | Amount spent today |
| `dailyLimit` | `number` | — | Soft daily cap; omit to hide the meter |
| `yesterdaySpend` | `number` | — | Yesterday's spend for the delta badge |
| `buckets` | `number[]` | `[]` | Hourly buckets, oldest first; peak bar turns amber |
| `label` | `string` | `Spend today` | Title |
| `formatValue` | `(value: number) => string` | `$0.00` | Amount formatter |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density |

## Accessibility

- The cap meter uses `role="meter"` with label and value text.
- Bucket bars are one labelled image (`role="img"`); individual values are in `title`s and the peak is restated in text.
- Transitions collapse under `prefers-reduced-motion`.

## Motion

- The spend total and percentage roll on change; the cap meter fill tweens with `--ease-smooth` and its tone shifts brand → amber → rose as spend approaches and passes the cap.
- Hourly bars stagger in once on mount and tween their height on updates; the peak segment is amber and restated in text.
- Nothing loops; `prefers-reduced-motion` collapses every tween to its end state.

## Do / Don't

- Do keep buckets in chronological order and the same unit as `todaySpend`.
- Don't rely on the amber peak alone — the peak amount is printed below the chart.
