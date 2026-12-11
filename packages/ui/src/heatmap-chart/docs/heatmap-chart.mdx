# Heatmap Chart

Grid of cells whose intensity encodes value, by row and column. Hand-rolled SVG — no chart library.

## Installation

```bash
npx shadcn@latest add @kumi/heatmap-chart
```

## Usage

```tsx
import { HeatmapChart } from "@kumi/ui/heatmap-chart"

export default function Demo() {
  return (
    <HeatmapChart
      title="Runs by hour"
      columns={["00:00", "06:00", "12:00"]}
      rows={[
        { label: "Mon", values: [3, 7, 12] },
        { label: "Tue", values: [9, 4, 6] },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rows` | `{ label: string; values: number[]; color?: string }[]` | — | One row per label, one cell per value |
| `columns` | `string[]` | `C1, C2, …` | Column headings |
| `title` | `string` | — | Header text; also seeds the accessible name |
| `ariaLabel` | `string` | derived from title | Overrides the SVG `role="img"` label |
| `showLegend` | `boolean` | `true` | Low → high intensity scale |
| `formatValue` | `(value: number) => string` | locale number | Formats cell values and the readout |
| `variant` | `"default" \| "quiet"` | `"default"` | Card surface or bare plot |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Container padding scale |
| `className` | `string` | — | Merged onto the root |

## Accessibility

- The SVG carries `role="img"` and an `aria-label` summarising the chart.
- Every cell is focusable; hover and focus outline the cell and update the dotmatrix readout. Focus rings are never removed.
- A visually hidden list repeats every row, column and value.
- Intensity is opacity over a semantic chart color, so it tracks dark and light themes.
- Motion respects `prefers-reduced-motion`.

## Motion

- Rows enter once on mount with the shared `s02-list-in` stagger (capped at 290ms); cell intensity tweens `fill-opacity` over 200ms snappy when data changes.
- Hover/focus highlight dims other cells with an eased opacity tween, and the dotmatrix readout restages with `s02-pop-in` (instant under reduced motion).
- The example swaps Runs/Errors datasets every 2.6s, pauses on hover/focus, and hands over permanently on first interaction.

## Do / Don't

- Do keep grids small enough that cell values stay legible.
- Don't encode sign in intensity — split positive and negative into separate rows or charts.
