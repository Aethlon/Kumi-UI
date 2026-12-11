# Swimlane Chart

One row per lane, with work blocks positioned on a shared scale. Blocks are buttons named with lane, span and status; hovering or selecting a block dims its peers, and the detail line repeats lane, span, progress and status as text. The lane area scrolls horizontally inside the card on narrow screens.

## Installation

```bash
npx shadcn@latest add @kumi/swimlane-chart
```

## Usage

```tsx
import { SwimlaneChart } from "@kumi/ui/swimlane-chart"

export default function SwimlaneChartDemo() {
  return (
    <SwimlaneChart
      label="Release 2.4 schedule"
      lanes={[
        { id: "design", label: "Design" },
        { id: "build", label: "Build" },
      ]}
      blocks={[
        { id: "wf", laneId: "design", label: "Wireframes", start: 0, end: 18, status: "complete", progress: 100 },
        { id: "api", laneId: "build", label: "API layer", start: 22, end: 58, status: "active", progress: 40 },
      ]}
      formatValue={(v) => `W${Math.round(v / 10) + 1}`}
    />
  )
}
```

## API

| Prop | Type | Notes |
| --- | --- | --- |
| `lanes` | `SwimlaneDef[]` | `{ id, label }` rows, in order. |
| `blocks` | `SwimlaneBlock[]` | `{ id, laneId, label, start, end, progress?, status? }`. Unknown lanes are ignored. |
| `label` | `string` | Visible label and figure summary. |
| `min` / `max` | `number` | Scale bounds. Defaults `0` / `100`. |
| `formatValue` | `(value: number) => string` | Ruler and detail formatting (weeks, dates, percents). |
| `selectedBlockId` | `string` | Controlled selection. |
| `onSelect` | `(block, lane) => void` | Fired when a block is activated. |

Block statuses: `complete`, `active`, `pending` (default), `blocked`.

## Accessibility

- Every block is a focusable button whose aria-label states lane, span, status and progress.
- Selection and hover dimming are visual only; the detail line and aria-labels carry the same information in text.
- The figure `aria-label` summarises lane/block counts and the selected block.

## Motion

- Block opacity and colour transitions use 150ms eased tweens and collapse under `prefers-reduced-motion`.

## Interaction

- Blocks fade in once on mount. Selecting a block (pointer or keyboard) opens the detail region with its span, progress and a printed status word; blocks are 44px tall on touch widths.

## When to use

- Parallel workstreams on one shared timeline where lanes matter more than exact dates.

## When not to use

- For date-accurate project schedules with dependencies - use `gantt-chart`.
- For a single linear timeline - use `timeline-scrubber` or `milestone-bar`.
