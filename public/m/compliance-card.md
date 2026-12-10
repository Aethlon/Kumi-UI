# Compliance Card

Control status card with progress, evidence count and next review date.

## When to use

- Use it to present intelligence telemetry (forecasts, confidence, scores, risks or controls) as a scannable matte card or panel.
- Do not use it for editing values, running models, or conveying state by colour alone - always pair tones with text labels.

## Install

```tsx
import { ComplianceCard } from "@kumi/ui/compliance-card"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `—` | See component types |
| `framework` | `string` | `—` | See component types |
| `status` | `compliant | partial | non-compliant | pending` | `—` | See component types |
| `progress` | `number` | `—` | See component types |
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

## Do / Don't

- Do keep risk and severity tones spare (`--rx-*` only for the level signal) and always restate the level as text.
- Do keep labels short so rows wrap cleanly at 390px.
- Don't imply certainty the model does not have - show confidence alongside any prediction.
