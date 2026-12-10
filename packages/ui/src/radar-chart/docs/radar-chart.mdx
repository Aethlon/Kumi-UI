# Radar Chart

Multi-axis profile against a shared scale. Hand-rolled SVG — no chart library.

## Installation

```bash
npx shadcn@latest add @kumi/radar-chart
```

## Usage

```tsx
import { RadarChart } from "@kumi/ui/radar-chart"

export default function Demo() {
  return (
    <RadarChart
      title="Agent profile"
      max={100}
      data={[
        { label: "Speed", value: 80 },
        { label: "Quality", value: 65 },
        { label: "Cost", value: 45 },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `{ label: string; value: number; color?: string }[]` | — | One vertex per axis |
| `title` | `string` | — | Header text; also seeds the accessible name |
| `ariaLabel` | `string` | derived from title | Overrides the SVG `role="img"` label |
| `showLegend` | `boolean` | `true` | Legend row of per-axis buttons |
| `formatValue` | `(value: number) => string` | locale number | Formats values and the readout |
| `max` | `number` | nice ceiling of max | Scale maximum for every axis |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface or bare plot |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Container padding scale |
| `className` | `string` | — | Merged onto the root |

## Accessibility

- The SVG carries `role="img"` and an `aria-label` summarising the chart.
- Every vertex is focusable; hover and focus enlarge the vertex and update the dotmatrix readout. Focus rings are never removed.
- A visually hidden list repeats every axis and value.
- Motion respects `prefers-reduced-motion`.

## Do / Don't

- Do pass an explicit `max` when axes share a known scale (e.g. /100).
- Do keep axes to seven or fewer so labels stay readable.
- Don't compare two profiles in one chart — toggle datasets instead.
