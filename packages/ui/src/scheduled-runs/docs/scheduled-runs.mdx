# Scheduled runs

Weekly session load planner: one tile per day with stacked capacity bars, a telemetry strip for the selected day, and the day's task list.

## Installation

```bash
npx shadcn@latest add @kumi/scheduled-runs
```

## Usage

```tsx
import { ScheduledRuns } from "@kumi/ui/scheduled-runs"

export function ScheduledRunsDemo() {
  return (
    <ScheduledRuns
      sessions={[
        { day: "Mon", limit: 10, tasks: [{ id: "1", title: "Dependency audit", units: 4 }] },
        { day: "Tue", limit: 10, tasks: [{ id: "2", title: "Full backfill", units: 9, split: true }] },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sessions` | `ScheduledRunSession[]` | — | `{ day, limit, tasks: { id, title, units, split? }[] }`. The first day starts selected. |
| `title` | `string` | `"Scheduled sessions"` | Panel heading and accessible name. |
| `subtitle` | `string` | — | Secondary header copy. |
| `showTelemetry` | `boolean` | `true` | Renders the day/tasks/units/load strip. |
| `className` | `string` | — | Merged onto the panel. |

## Motion

- Day tiles are pressed-state buttons: eased background/shadow tween (200ms, `--ease-snappy`) plus `active:scale-[0.98]`.
- Capacity bars stagger in once on mount (`s02-list-in`, ≤ 290ms) and tween their height on data changes.
- Selecting a day restages the task list (keyed reveal) and rolls the telemetry readings instead of snapping.
- No looping motion; `prefers-reduced-motion` collapses every tween to its end state.

## Accessibility

- Day tiles are real buttons with `aria-pressed`, Tab reachable, Enter/Space operable, and a visible focus-visible ring.
- The selected day's task list is labelled (`aria-label="<day> tasks"`).
- Percentages and unit counts are printed as text, never color alone.

## When to use

- Planning weekly agent capacity, or inspecting a day's load and splits.

## When not to use

- For live per-agent state, use `swarm-status` or `swarm-panel`.
