# Risk Card

A named risk with level, likelihood and impact, its mitigation and an acknowledge action.

## When to use

- Use it to present intelligence telemetry (forecasts, confidence, scores, risks or controls) as a scannable matte card or panel.
- Do not use it for editing values, running models, or conveying state by colour alone - always pair tones with text labels.

## Install

```tsx
import { RiskCard } from "@kumi/ui/risk-card"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `—` | See component types |
| `level` | `low | medium | high | critical` | `—` | See component types |
| `mitigation` | `string` | `—` | See component types |
| `likelihood / impact` | `number` | `—` | See component types |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain (no border/background) for embedding |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density of the container |
| `className` | `string` | - | Merged after the component classes |

## Variants

- `variant="plain"` drops the card chrome so the surface can sit inside another container.
- `size` adjusts density only; semantics are identical at every size.

## Accessibility

- The level badge pairs its `--rx-*` tint with the printed level word — colour is never the only signal.
- The Acknowledge action is a real button with a visible `focus-visible` ring, keyboard support and a 44px touch target; the acknowledged state crossfades in and is announced with `role="status"`.
- Card entrance and the acknowledged reveal are short eased tweens that collapse to the end state under `prefers-reduced-motion`.
- Likelihood, impact and exposure use `font-dotmatrix` with tabular numbers; body text stays `font-normal`. No `font-bold`.

## Do / Don't

- Do keep risk and severity tones spare (`--rx-*` only for the level signal) and always restate the level as text.
- Do keep labels short so rows wrap cleanly at 390px.
- Don't imply certainty the model does not have - show confidence alongside any prediction.
