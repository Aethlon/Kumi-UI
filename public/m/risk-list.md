# Risk List

Scrollable rows of risks with severity badges and likelihood-impact scores.

## When to use

- Use it to present intelligence telemetry (forecasts, confidence, scores, risks or controls) as a scannable matte card or panel.
- Do not use it for editing values, running models, or conveying state by colour alone - always pair tones with text labels.

## Install

```tsx
import { RiskList } from "@kumi/ui/risk-list"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | `Risks` | See component types |
| `risks` | `RiskListItem[]` | `—` | See component types |
| `variant` | `"default" \| "plain"` | `"default"` | Card chrome, or plain (no border/background) for embedding |
| `size` | `"sm" \| "default" \| "lg"` | `"default"` | Density of the container |
| `className` | `string` | - | Merged after the component classes |

## Variants

- `variant="plain"` drops the card chrome so the surface can sit inside another container.
- `size` adjusts density only; semantics are identical at every size.

## Accessibility

- Each level badge pairs its `--rx-*` tint with the printed level word; likelihood × impact scores are printed as numbers beside it.
- Rows stagger in once on mount with the shared `s02-list-in` entrance, which collapses to the end state under `prefers-reduced-motion`.
- Scores, confidence, IDs and counts use `font-dotmatrix` with tabular numbers; body text stays `font-normal`. No `font-bold`.

## Do / Don't

- Do keep risk and severity tones spare (`--rx-*` only for the level signal) and always restate the level as text.
- Do keep labels short so rows wrap cleanly at 390px.
- Don't imply certainty the model does not have - show confidence alongside any prediction.
