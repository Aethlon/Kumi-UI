# Watchlist Card

One watched metric with its current value, alert limit, status and watch toggle.

## When to use

- Use it to pin one metric you keep glancing at, with its alert limit.
- Do not use it to show many metrics at once (use Watchlist Panel), or to edit limits.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `p95 latency` | Metric name |
| `value` | `number` | `—` | Current value |
| `unit / decimals` | `string / number` | `— / 0` | Suffix and fixed decimals for the value |
| `deltaLabel` | `string` | `—` | Change caption, e.g. "+4.2% / 1H" |
| `threshold / operator` | `number / "above" \| "below"` | `— / above` | Alert limit used to derive status |
| `thresholdLabel` | `string` | `derived` | Limit caption override |
| `status` | `WatchlistCardStatus` | `derived` | ok / warning / breached override |
| `sparkline` | `number[]` | `—` | Oldest-first samples drawn as a hairline |
| `watched / defaultWatched / onWatchedChange` | `boolean` | `— / true / —` | Eye toggle, controlled or uncontrolled |
| `variant / size` | `—` | `default` | Card chrome and density |
| className | string | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card chrome so the component can sit inside another surface.
- `size` adjusts density only; semantics are identical at every size.

## Accessibility

- Interactive controls are native buttons/inputs or the shared Switch, with visible focus rings and `aria-pressed`/`aria-checked` state.
- Values use `font-dotmatrix` with tabular numbers; body text stays `font-normal` at 390px and up.
- Width/opacity transitions are eased tweens that collapse under `prefers-reduced-motion`.
- The watch toggle is a real button with `aria-pressed` and a spoken label ("Stop watching …").
- Status is derived from `value` vs `threshold` (warning within 10%) unless `status` overrides it.

## Do / Don't

- Do restate every colour-coded state as text (status word, percentage, or spoken meter text).
- Do keep reactive tones spare: brand normally, amber near a limit, rose only past it.
- Don't convey state by colour alone, and don't nest this card inside another card with the default chrome.
