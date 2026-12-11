# Insight chart

Bars with amber diamond markers on the periods that carry an insight. Hover or focus a bar to dim the rest and read the insight under the chart. A `highlight` point starts selected.

## Installation

```bash
npx shadcn@latest add @kumi/insight-chart
```

## Usage

```tsx
import { InsightChart } from "@kumi/ui/insight-chart"

<InsightChart
  title="Weekly mentions"
  unit="mentions"
  data={[{ label: "Thu", value: 84, insight: "Spike after the rebuild post.", highlight: true }]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `InsightPoint[]` | — | label, value, optional insight note and highlight |
| `title` | string | `Insights` | Panel heading |
| `unit` | string | — | Unit appended to values in labels and readout |
| `emptyLabel` | string | `No data to plot yet.` | Empty state copy |

## Accessibility

- `role="img"` summary states bar count, peak and marker count; bars are focusable buttons with full labels.
- The readout is `aria-live="polite"`; the diamond always pairs with insight text, never color alone.
- Scrolls horizontally at 390px; opacity tweens collapse under `prefers-reduced-motion`.

## Motion & touch

- The chart stages in once (`s02-dialog-in`); bars dim and the readout cross-fades as you hover or focus a bar, with a visible ring stroke on focus. Bars live in a sideways-scrolling well so nothing overflows at 390px.
- The amber diamond is always paired with the printed insight sentence in the live readout — never colour alone. Motion collapses to the final state under `prefers-reduced-motion`.
- The example autoplays a calm 2.6s cycle of weekly datasets, pauses on hover/focus, hands over permanently on interaction, and stays static under reduced motion.

## When to use

- Periodic volumes where a few periods deserve a note.

## When not to use

- Continuous signals — use Signal chart.
- Forecasts — use Forecast chart.
