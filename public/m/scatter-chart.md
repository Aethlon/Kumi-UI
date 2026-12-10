# Scatter Chart

Two numeric axes — find clusters and outliers. Hand-rolled SVG — no chart library.

## Installation

```bash
npx shadcn@latest add @kumi/scatter-chart
```

## Usage

```tsx
import { ScatterChart } from "@kumi/ui/scatter-chart"

export default function Demo() {
  return (
    <ScatterChart
      title="Latency vs errors"
      data={[
        { label: "Alpha", x: 12, y: 30 },
        { label: "Beta", x: 28, y: 18 },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `{ label: string; x: number; y: number; color?: string }[]` | — | Points on padded min–max domains |
| `title` | `string` | — | Header text; also seeds the accessible name |
| `ariaLabel` | `string` | derived from title | Overrides the SVG `role="img"` label |
| `showLegend` | `boolean` | `true` | Legend row of per-point buttons |
| `formatValue` | `(value: number) => string` | locale number | Formats coordinates and the readout |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface or bare plot |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Container padding scale |
| `className` | `string` | — | Merged onto the root |

## Accessibility

- The SVG carries `role="img"` and an `aria-label` summarising the chart.
- Every point is focusable; hover and focus enlarge the point and update the dotmatrix readout with both coordinates. Focus rings are never removed.
- A visually hidden list repeats every label and coordinate pair.
- Motion respects `prefers-reduced-motion`.

## Do / Don't

- Do name the axes in the title — the plot shows ticks only.
- Don't encode a third variable in color alone — use `bubble-chart` for size.
