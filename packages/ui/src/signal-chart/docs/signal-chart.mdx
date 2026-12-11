# Signal chart

A line against a dashed amber threshold. Points above the line are rose, below are brand, and the readout spells out ABOVE or BELOW THRESHOLD in words. Use it for drift, latency budgets and quality gates.

## Installation

```bash
npx shadcn@latest add @kumi/signal-chart
```

## Usage

```tsx
import { SignalChart } from "@kumi/ui/signal-chart"

<SignalChart
  title="Confidence drift"
  threshold={0.7}
  thresholdLabel="Alert at"
  data={[{ label: "10:00", value: 0.74 }]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `SignalPoint[]` | — | label + value per point |
| `threshold` | number | — | Dashed reference line value |
| `thresholdLabel` | string | `Threshold` | Label drawn at the line's right end |
| `title` / `unit` | string | `Signal` / — | Heading and value unit |
| `emptyLabel` | string | `No data to plot yet.` | Empty state copy |

## Accessibility

- `role="img"` summary states point count, threshold and crossings; points are focusable with above/below in their labels.
- Legend pairs every color with a word (Below / Above / threshold name).
- Scrolls horizontally at 390px; point tweens collapse under `prefers-reduced-motion`.

## Motion

- The line draws once on mount (300ms `--ease-smooth` dashoffset tween); points ease with `--ease-snappy`. Nothing loops unless the data is live.
- Under `prefers-reduced-motion` the line renders at its final state immediately.

## When to use

- "Is this signal over the line?" panels.

## When not to use

- Flagged outliers on a normal line — use Anomaly chart.
- Period totals — use Insight chart.
