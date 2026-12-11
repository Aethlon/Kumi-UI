# Score Meter

Segmented score meter with threshold tones (rose < 40%, amber < 60%, brand < 80%, emerald above) and a derived grade pill: Needs work / Fair / Good / Strong / Excellent.

## Installation

```bash
npx shadcn@latest add @kumi/score-meter
```

## Usage

```tsx
import { ScoreMeter } from "@kumi/ui/score-meter"

export function ScoreMeterDemo() {
  return <ScoreMeter value={72} label="Health score" variant="boxed" />
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Score between `min` and `max` (clamped) |
| `min` / `max` | `number` | `0` / `100` | Range |
| `label` | `string` | `"Score"` | Accessible name and heading |
| `segments` | `number` | `10` | Number of segments |
| `showGrade` | `boolean` | `true` | Grade pill |
| `variant` | `"default" \| "boxed"` | `"default"` | Bare meter or card shell |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Width cap |

## Accessibility

- Root carries `role="meter"` with `aria-valuenow` (raw clamped value), `aria-valuemin`, `aria-valuemax`, `aria-label`, and `aria-valuetext` (“72 of 100, Good”).
- The segmented track is `aria-hidden`; the value and grade are visible text, never color alone.

## Motion

- Segment colors tween over 300ms `--ease-smooth`, staggered by at most 200ms on mount and on value changes; the grade tone sits on a dot beside the printed grade word. `prefers-reduced-motion` collapses it via the token layer.

## When to use

- Health, quality, and confidence scores with a meaningful range.

## When not to use

- For a single physical quantity with units — use `Thermometer` or `RadialGauge`.
