# Kanban Metrics

One card per board column: card count, a WIP meter against the column limit, throughput and lead time. Columns at or over their limit get a text badge (and a warning icon when over); the header summarises total cards and how many columns are over or near their limit. The card row scrolls horizontally inside the panel on narrow screens.

## Installation

```bash
npx shadcn@latest add @kumi/kanban-metrics
```

## Usage

```tsx
import { KanbanMetrics } from "@kumi/ui/kanban-metrics"

export default function KanbanMetricsDemo() {
  return (
    <KanbanMetrics
      label="Sprint board"
      columns={[
        { id: "backlog", label: "Backlog", count: 42, wipLimit: 50 },
        { id: "progress", label: "In progress", count: 9, wipLimit: 8, throughput: 6, leadTimeDays: 4.2 },
        { id: "review", label: "Review", count: 6, wipLimit: 6 },
        { id: "done", label: "Done", count: 18, throughput: 7 },
      ]}
    />
  )
}
```

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `columns` | `KanbanColumnMetric[]` | `{ id, label, count, wipLimit?, throughput?, leadTimeDays? }` in board order. |
| `label` | `string` | Visible label and figure summary. |
| `showWipLimit` | `boolean` | Hides meters and limit badges. Defaults to true. |
| `selectedId` | `string` | Controlled selection. |
| `onSelect` | `(column, index) => void` | Fired when a column header is activated. |

WIP states: `within` below 80% of the limit, `near` at 80% or more, `over` above the limit (meter capped at 100%).

## Accessibility

- Column headers are toggle buttons naming count and WIP state in words.
- Over-limit is stated in the badge text and the figure summary, never by meter colour alone.
- The selected column detail is a polite live region.

## Motion

- Meter fills and selection rings use eased transitions (`--ease-snappy`) and collapse under `prefers-reduced-motion`.
- Column cards stagger in once on mount (`s02-list-in`, capped at 290ms); counts restage with `s02-pop-in` when they change, and the selected-column detail restages the same way on selection.
- Column header buttons are 44px touch targets with hover tint, focus ring and a `0.98` press; the board scrolls inside its own row at 390px.
- The example rotates the selected column every 2.6s, pauses on hover/focus, and hands over permanently on the first column selection.

## When to use

- Board health readouts: where work piles up, which column breaches its WIP limit, and how fast it flows.

## When not to use

- For moving cards - use a full board component; this is a read-only metric summary.
- For time-series flow - use `flow-metrics`.
