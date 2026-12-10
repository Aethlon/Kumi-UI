# Bar Chart

Vertical bars for comparing values across categories. Hand-rolled SVG — no chart library.

## Installation

```bash
npx shadcn@latest add @kumi/bar-chart
```

## Usage

```tsx
import { BarChart } from "@kumi/ui/bar-chart"

export default function Demo() {
  return (
    <BarChart
      title="Agent runs"
      data={[
        { label: "Mon", value: 42 },
        { label: "Tue", value: 68 },
        { label: "Wed", value: 31 },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `{ label: string; value: number; color?: string }[]` | — | Bars to render |
| `title` | `string` | — | Header text; also seeds the chart's accessible name |
| `ariaLabel` | `string` | derived from title | Overrides the SVG `role="img"` label |
| `showLegend` | `boolean` | `true` | Legend row of per-bar buttons |
| `formatValue` | `(value: number) => string` | locale number | Formats axis, value and readout numbers |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface or bare plot |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Container padding scale |
| `className` | `string` | — | Merged onto the root |

## Accessibility

- The SVG carries `role="img"` and an `aria-label` summarising the chart.
- Every bar is a focusable point (`Tab` through them); hover and focus highlight the bar and update the dotmatrix readout. Focus rings are never removed.
- A visually hidden list repeats every label and value for screen readers.
- Bar growth respects `prefers-reduced-motion` (`motion-reduce`).

## Do / Don't

- Do keep category labels short — long labels truncate on small screens.
- Do pair color with the legend value; never convey value by color alone.
- Don't use for time series with many points — use `line-chart` instead.
