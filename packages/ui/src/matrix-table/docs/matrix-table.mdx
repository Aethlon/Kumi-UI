# Matrix Table

A heatmap matrix on the shared Table primitives. Shading is a brand-token opacity scaled between the grid minimum and maximum (or per row when `normalize="row"`); the value is always printed in the cell, and the legend shows the scale ends. Hovering or focusing a cell highlights its row and column headers. The table scrolls horizontally inside the card at narrow widths.

## Installation

```bash
npx shadcn@latest add @kumi/matrix-table
```

## Usage

```tsx
import { MatrixTable } from "@kumi/ui/matrix-table"

export default function MatrixTableDemo() {
  return (
    <MatrixTable
      label="Weekly active usage by feature and plan (%)"
      cornerLabel="Feature"
      rowLabels={["Search", "Exports", "Alerts"]}
      columnLabels={["Free", "Starter", "Pro", "Enterprise"]}
      values={[
        [92, 96, 99, 100],
        [18, 44, 71, 88],
        [2, 15, 47, 79],
      ]}
      formatValue={(v) => `${v}%`}
    />
  )
}
```

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `rowLabels` / `columnLabels` | `string[]` | Axis labels aligned with `values`. |
| `values` | `(number \| null)[][]` | Grid cells; `null` renders a dash and is excluded from scaling. |
| `label` | `string` | Visible label and table summary. |
| `cornerLabel` | `string` | First header cell text. |
| `formatValue` | `(value: number) => string` | Cell and legend formatting. |
| `normalize` | `"global" \| "row"` | Scale shading across the grid or within each row. |
| `onCellSelect` | `(selection) => void` | Fired with row/column indexes, labels and value. |

## Accessibility

- Cells are toggle buttons named "row, column, value" (or "no data").
- Shading is redundant with printed values and legend endpoints; it never carries meaning alone.
- A screen-reader caption lists both axes.

## Motion

- Header highlights and cell rings use 150ms eased transitions and collapse under `prefers-reduced-motion`.

## When to use

- Two-axis comparisons where relative intensity should be scannable across the whole grid.

## When not to use

- For retention readings with cohort sizes - use `cohort-table`.
- For totals and reconciliation - use `pivot-table`.
