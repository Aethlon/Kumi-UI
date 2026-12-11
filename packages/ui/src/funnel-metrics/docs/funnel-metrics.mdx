# Funnel Metrics

Narrowing stage bars with the accounting beside each bar: share of the top stage, step conversion from the previous stage, and units and percent dropped. The header badge and progress bar carry overall conversion; selecting a stage repeats its numbers in a detail line.

## Installation

```bash
npx shadcn@latest add @kumi/funnel-metrics
```

## Usage

```tsx
import { FunnelMetrics } from "@kumi/ui/funnel-metrics"

export default function FunnelMetricsDemo() {
  return (
    <FunnelMetrics
      label="Activation funnel"
      stages={[
        { id: "visits", label: "Visits", value: 12000 },
        { id: "signups", label: "Signups", value: 4800 },
        { id: "activated", label: "Activated", value: 2150 },
        { id: "paid", label: "Paid", value: 640 },
      ]}
    />
  )
}
```

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `stages` | `FunnelStageMetric[]` | `{ id, label, value, detail? }` widest to narrowest. |
| `label` | `string` | Visible label and figure summary. |
| `formatValue` | `(value: number) => string` | Stage and drop-off formatting. |
| `showDropOff` | `boolean` | Hides per-stage drop-off rows. Defaults to true. |
| `selectedId` | `string` | Controlled selection. |
| `onSelect` | `(stage, index) => void` | Fired when a stage row is activated. |

Share, conversion and drop-off percentages are computed from neighbouring values; a zero denominator yields `0%`.

## Accessibility

- Stage rows are buttons whose aria-labels state value, share of top, step conversion and dropped count/percent in words.
- Shading intensity never carries meaning on its own - every figure is printed beside its bar.

## Motion

- Bar widths transition with eased layout tweens and collapse under `prefers-reduced-motion`.

- Stage bars grow from zero on mount with a capped stagger, rows press at 0.99, and the detail line restages with a pop on selection. All collapse under `prefers-reduced-motion`.

## When to use

- Acquisition and activation funnels where drop-off between stages is the question.

## When not to use

- For flows that branch or rejoin - use `flow-metrics`.
- For a decorative narrowing graphic without accounting - `funnel-chart` is lighter.
