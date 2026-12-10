# Sankey Diagram

Simple two-stage flow: sources on the left, targets on the right, band width proportional to value. Hand-rolled SVG — no chart library.

## Installation

```bash
npx shadcn@latest add @kumi/sankey-diagram
```

## Usage

```tsx
import { SankeyDiagram } from "@kumi/ui/sankey-diagram"

export default function Demo() {
  return (
    <SankeyDiagram
      title="Run flow"
      links={[
        { source: "Search", target: "Done", value: 40 },
        { source: "Draft", target: "Done", value: 25 },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `links` | `{ source: string; target: string; value: number; color?: string }[]` | — | Flows from source to target |
| `title` | `string` | — | Header text; also seeds the accessible name |
| `ariaLabel` | `string` | derived from title | Overrides the SVG `role="img"` label |
| `showLegend` | `boolean` | `true` | Legend row of sources with totals |
| `formatValue` | `(value: number) => string` | locale number | Formats flows, totals and the readout |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface or bare plot |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Container padding scale |
| `className` | `string` | — | Merged onto the root |

## Accessibility

- The SVG carries `role="img"` and an `aria-label` summarising the chart.
- Every band is focusable; hover and focus emphasise the band and update the dotmatrix readout. Focus rings are never removed.
- A visually hidden list repeats every source, target and value.
- Motion respects `prefers-reduced-motion`.

## Do / Don't

- Do keep this to two stages — multi-stage Sankey layouts need a dedicated flow library.
- Do balance totals: bands use the source total as the scale, so mismatched in/out totals will show as unequal node heights.
- Don't use for part-to-whole share — use `pie-chart`.
