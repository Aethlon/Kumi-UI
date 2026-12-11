# Cohort Table

Retention percents per cohort and period, built on the shared Table primitives. Cell shading is an opacity step of the brand token scaled by the value, and the number is always printed in the cell, so the grid reads without colour. Unobserved cells are dashes; a legend and a selectable-cell detail line finish the panel. The table scrolls horizontally inside the card at narrow widths.

## Installation

```bash
npx shadcn@latest add @kumi/cohort-table
```

## Usage

```tsx
import { CohortTable } from "@kumi/ui/cohort-table"

export default function CohortTableDemo() {
  return (
    <CohortTable
      label="Weekly retention by signup cohort"
      periods={["Week 0", "Week 1", "Week 2"]}
      rows={[
        { id: "jan", label: "Jan 2026", size: 1840, values: [100, 62, 48] },
        { id: "feb", label: "Feb 2026", size: 2015, values: [100, 66, 52] },
      ]}
    />
  )
}
```

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `rows` | `CohortRow[]` | `{ id, label, size, values }`; `values` are percents or `null` when unobserved. |
| `periods` | `string[]` | Column headers; generated as "Period n" when omitted. Short rows pad with dashes. |
| `label` | `string` | Visible label and table summary. |
| `formatValue` | `(value: number) => string` | Cell formatting (percent, users, counts). |
| `onCellSelect` | `(selection) => void` | Fired with row, period and value when a cell is activated. |

## Accessibility

- Cells are toggle buttons named "cohort, period, percent retained" (or "not yet observed").
- Shading is redundant with the printed value and the legend; meaning never depends on colour alone.
- The table carries a screen-reader caption describing rows, columns and dash meaning.

## Motion

- Cell hover/selection rings use 150ms eased transitions and collapse under `prefers-reduced-motion`.

## When to use

- Retention analysis: does each newer cohort keep more users at week n?

## When not to use

- For arbitrary two-axis values without a cohort/size reading - use `matrix-table`.
- For grouped rollups with totals - use `pivot-table`.

## Interaction

- Cells are 44px toggle buttons: hover ring, focus ring, press scale, and a `data-selected` ring once chosen. The selection readout reveals with a `grid-rows` 0fr-to-1fr tween plus opacity; rows fade in with a capped stagger on mount.
