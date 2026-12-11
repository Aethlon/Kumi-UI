# Forecast Panel

Forecast range bands per interval with a centred value marker and optional confidence.

## When to use

- Use it to present intelligence telemetry (forecasts, confidence, scores, risks or controls) as a scannable matte card or panel.
- Do not use it for editing values, running models, or conveying state by colour alone - always pair tones with text labels.

## Install

```tsx
import { ForecastPanel } from "@kumi/ui/forecast-panel"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `Forecast` | See component types |
| `unit` | `string` | `—` | See component types |
| `points` | `ForecastPoint[]` | `—` | See component types |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain (no border/background) for embedding |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density of the container |
| `className` | `string` | - | Merged after the component classes |

## Variants

- `variant="plain"` drops the card chrome so the surface can sit inside another container.
- `size` adjusts density only; semantics are identical at every size.

## Accessibility

- Meters expose `role="meter"` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-label` and a human-readable `aria-valuetext` where a bar is shown.
- Acknowledge actions are real buttons with visible `focus-visible` rings and keyboard support.
- Width transitions are eased tweens and collapse under `prefers-reduced-motion` (`motion-reduce:transition-none`).
- Scores, confidence, IDs and counts use `font-dotmatrix` with tabular numbers; body text stays `font-normal`. No `font-bold`.

## Motion & touch

- Interval rows stage in once with `s02-list-in` (≤300ms); each range band and value marker tweens `left`/`width` 500ms `--ease-smooth` with a 60ms stagger capped at 240ms when points change.
- `--brand` lives only on the band/marker beside the printed value, range and confidence badge. Nothing is hover-only and the panel fits 390px.
- The example autoplays a calm 2.6s cycle between the 7-day and 30-day horizons, pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## Do / Don't

- Do keep risk and severity tones spare (`--rx-*` only for the level signal) and always restate the level as text.
- Do keep labels short so rows wrap cleanly at 390px.
- Don't imply certainty the model does not have - show confidence alongside any prediction.
