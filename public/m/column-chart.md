# Column Chart

Horizontal bars for comparing values across categories. In Kumi, `column-chart` is the horizontal variant and `bar-chart` the vertical one. Hand-rolled SVG — no chart library.

## Installation

```bash
npx shadcn@latest add @kumi/column-chart
```

## Usage

```tsx
import { ColumnChart } from "@kumi/ui/column-chart"

export default function Demo() {
  return (
    <ColumnChart
      title="Tokens by task"
      data={[
        { label: "Search", value: 128 },
        { label: "Summarise", value: 84 },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `{ label: string; value: number; color?: string }[]` | — | Rows to render |
| `title` | `string` | — | Header text; also seeds the accessible name |
| `ariaLabel` | `string` | derived from title | Overrides the SVG `role="img"` label |
| `showLegend` | `boolean` | `true` | Legend row of per-row buttons |
| `formatValue` | `(value: number) => string` | locale number | Formats values and the readout |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface or bare plot |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Container padding scale |
| `className` | `string` | — | Merged onto the root |

## Accessibility

- The SVG carries `role="img"` and an `aria-label` summarising the chart.
- Every row is a focusable point; hover and focus highlight the row and update the dotmatrix readout. Focus rings are never removed.
- A visually hidden list repeats every label and value.
- Bar growth respects `prefers-reduced-motion`.

## Do / Don't

- Do keep row labels short — they truncate past 11 characters in the plot.
- Don't use when order is chronological and dense — use `bar-chart` or `line-chart`.

## Interaction

- Bars grow once on mount (300ms ease, stagger delays capped at 240ms) and tween their width when data changes. Hover and keyboard focus highlight the same point; legend chips are 44px targets with press feedback.
