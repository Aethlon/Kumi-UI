# Area Chart

Trends over an ordered axis with a filled area under the line. Hand-rolled SVG — no chart library.

## Installation

```bash
npx shadcn@latest add @kumi/area-chart
```

## Usage

```tsx
import { AreaChart } from "@kumi/ui/area-chart"

export default function Demo() {
  return (
    <AreaChart
      title="Runs by month"
      data={[
        { label: "Jan", value: 12 },
        { label: "Feb", value: 19 },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `{ label: string; value: number; color?: string }[]` | — | Ordered points |
| `title` | `string` | — | Header text; also seeds the accessible name |
| `ariaLabel` | `string` | derived from title | Overrides the SVG `role="img"` label |
| `showLegend` | `boolean` | `true` | Legend row of per-point buttons |
| `formatValue` | `(value: number) => string` | locale number | Formats axis and readout numbers |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface or bare plot |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Container padding scale |
| `className` | `string` | — | Merged onto the root |

## Accessibility

- The SVG carries `role="img"` and an `aria-label` summarising the chart.
- Every point is focusable; hover and focus highlight the point and update the dotmatrix readout. Focus rings are never removed.
- A visually hidden list repeats every label and value.
- Motion respects `prefers-reduced-motion`.

## Do / Don't

- Do use the fill for magnitude emphasis on a single series.
- Don't stack comparisons into one fill — use `line-chart` for reading exact values.
