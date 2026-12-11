# Exposure Card

Exposed-asset count against the total surface, with a derived exposure level.

## When to use

- Use it to present intelligence telemetry (forecasts, confidence, scores, risks or controls) as a scannable matte card or panel.
- Do not use it for editing values, running models, or conveying state by colour alone - always pair tones with text labels.

## Install

```tsx
import { ExposureCard } from "@kumi/ui/exposure-card"
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `Exposure` | See component types |
| `exposedAssets` | `number` | `—` | See component types |
| `totalAssets` | `number` | `—` | See component types |
| `surface` | `string` | `—` | See component types |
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

- The meter fill tweens `width` 450ms `--ease-smooth` when `exposedAssets` changes (via the shared `ProgressIndicator`), and breakdown rows stage in once with `s02-list-in` (≤300ms).
- Level colour (`--rx-rose` High, `--rx-amber` Moderate, `--rx-emerald` Low) lives only on the badge/bar beside the printed level word and the meter's `aria-valuetext`. No hover-only affordances; the card fits 390px.
- The example autoplays a calm 2.6s cycle (Low → Moderate → High), pauses on hover/focus, hands over permanently on interaction, and stays static under `prefers-reduced-motion`.

## Do / Don't

- Do keep risk and severity tones spare (`--rx-*` only for the level signal) and always restate the level as text.
- Do keep labels short so rows wrap cleanly at 390px.
- Don't imply certainty the model does not have - show confidence alongside any prediction.
