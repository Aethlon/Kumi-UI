# Scatter Insight

Scatter plot with a fitted trend line, selectable points and an insight callout.

## When to use

- Use it to show the shape of a relationship and call out the points that matter.
- Do not use it to replace a table when exact values must be read off.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `Latency vs errors` | Heading |
| `points` | `ScatterInsightPoint[]` | `defaults` | Points: `id`, `label`, `x`, `y`, optional `highlight` |
| `xLabel / yLabel` | `string` | `—` | Axis captions rendered as dotmatrix text |
| `xMax / yMax` | `number` | `1000 / 4` | Plot maxima; values clamp into the plot |
| `insight / insightTitle` | `string` | `derived` | Callout body/title; body derives from the trend slope |
| `showTrendLine` | `boolean` | `true` | Least-squares trend line (dashed) |
| `variant / size` | `—` | `default` | Card chrome and density |
| className | string | — | Merged after the component classes |

## Variants

- `variant="plain"` drops the card chrome so the component can sit inside another surface.
- `size` adjusts density only; semantics are identical at every size.

## Accessibility

- Interactive controls are native buttons/inputs or the shared Switch, with visible focus rings and `aria-pressed`/`aria-checked` state.
- Values use `font-dotmatrix` with tabular numbers; body text stays `font-normal` at 390px and up.
- Width/opacity transitions are eased tweens that collapse under `prefers-reduced-motion`.
- Points are focusable (`role=button` in the SVG, Enter/Space to select) and mirrored by selector chips (44px touch targets) and a screen-reader list; the selected point is named in the callout readout.
- Points fade in once on mount with a capped stagger (≤300ms total) and the trend line fades in behind them; under `prefers-reduced-motion` the final plot renders immediately.
- Highlighted points use the amber telemetry token sparingly; the trend line is dashed brand.

## Do / Don't

- Do restate every colour-coded state as text (status word, percentage, or spoken meter text).
- Do keep reactive tones spare: brand normally, amber near a limit, rose only past it.
- Don't convey state by colour alone, and don't nest this card inside another card with the default chrome.
