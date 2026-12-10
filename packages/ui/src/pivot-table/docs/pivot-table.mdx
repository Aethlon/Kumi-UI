# Pivot Table

Grouped rows with computed row totals, group subtotal badges and a grand-total footer - all derived from the cell values. Value cells are buttons reporting group, row, column and value; `null` cells render as dashes and never pollute totals. Built on the shared Table primitives, so the grid scrolls horizontally inside the card at narrow widths.

## Installation

```bash
npx shadcn@latest add @kumi/pivot-table
```

## Usage

```tsx
import { PivotTable } from "@kumi/ui/pivot-table"

export default function PivotTableDemo() {
  return (
    <PivotTable
      label="Revenue by region and segment ($k)"
      rowHeader="Segment"
      columns={["Q1", "Q2", "Q3", "Q4"]}
      groups={[
        {
          label: "North America",
          rows: [
            { label: "Enterprise", values: [412, 438, 471, 502] },
            { label: "SMB", values: [158, 171, 184, 197] },
          ],
        },
      ]}
    />
  )
}
```

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `groups` | `PivotGroupDef[]` | `{ label, rows: { label, values }[] }`; values align with `columns`. |
| `columns` | `string[]` | Column headers. |
| `rowHeader` | `string` | First-column header. Defaults to "Segment". |
| `label` | `string` | Visible label and table summary. |
| `formatValue` | `(value: number) => string` | Cell, subtotal and footer formatting. |
| `onCellSelect` | `(selection) => void` | Fired with group, row, column and value. |

## Accessibility

- Value cells are toggle buttons named "group, row, column, value" (or "no data").
- Totals are real table footer/header cells, read in table order by assistive tech.
- A screen-reader caption describes structure, columns and dash meaning.

## Motion

- Cell hover/selection transitions use 150ms eased tweens and collapse under `prefers-reduced-motion`.

## When to use

- Rollups: region x segment, channel x quarter, with subtotals that must reconcile.

## When not to use

- For retention grids - use `cohort-table`.
- For heatmap-style scanning - use `matrix-table`.
