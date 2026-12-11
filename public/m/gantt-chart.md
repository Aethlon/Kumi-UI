# Gantt Chart

A real project schedule: computed date ticks, task bars sized from start to end, an inset progress fill, milestone diamonds, dependency elbows, a today line and a status legend with counts. Monochrome plus the single brand accent.

## Installation

```bash
npx shadcn@latest add @kumi/gantt-chart
```

## Usage

Dates are ISO strings (`yyyy-mm-dd`). `end` is inclusive; `duration` is a length in days and is used when `end` is omitted. `range` is optional — the chart computes it from the tasks.

```tsx
import { GanttChart } from "@kumi/ui/gantt-chart"

export default function GanttChartDemo() {
  return (
    <GanttChart
      tasks={[
        {
          label: "Discovery",
          start: "2026-11-16",
          end: "2026-12-04",
          progress: 100,
          status: "complete",
          assignee: "Mira Chen",
        },
        {
          label: "Design system",
          start: "2026-12-07",
          end: "2026-12-24",
          progress: 62,
          status: "on-track",
          dependencies: ["Discovery"],
          assignee: "Ari Okafor",
        },
        {
          label: "Build core",
          start: "2027-01-04",
          end: "2027-02-12",
          progress: 34,
          status: "at-risk",
          dependencies: ["Design system"],
        },
        {
          label: "Beta rollout",
          start: "2027-02-15",
          end: "2027-03-12",
          progress: 0,
          status: "pending",
        },
        { label: "Launch", start: "2027-03-19", milestone: true, status: "pending" },
      ]}
    />
  )
}
```

Day-index mode works the same way without dates (useful in tests or relative plans):

```tsx
<GanttChart tasks={[{ label: "Spike", start: 0, duration: 4, progress: 50 }]} />
```

## API

- `tasks` — `GanttTask[]`. Required. Each task has a `label` and a `start` (ISO date or day index), plus `end` **or** `duration`.
- `task.progress` — number, 0–100. Defaults to 100 for `status: "complete"`, otherwise 0. Rendered as an inset fill inside the bar.
- `task.status` — `"complete" | "on-track" | "at-risk" | "pending"`. Defaults to `"pending"`.
- `task.milestone` — boolean. Draws a point-in-time diamond instead of a bar.
- `task.dependencies` — `string[]`. Task ids or labels that must finish first; drawn as thin rounded elbows.
- `task.assignee` — string. Shown under the label on wide layouts, in the tooltip and in the hidden table.
- `task.id` — string. Optional stable id; defaults to the label. Dependencies may reference either.
- `range` — `{ from, to }`. Optional timeline window. Computed from the tasks when omitted.
- `className` — string. Additional classes merged onto the root `<figure>`.

## Legend

Complete, on track, at risk and pending carry counts; milestones are counted separately. Complete and on track use the brand hue; at risk is muted with a brand ring; pending is muted. There is no amber, red or green — status is also written in the row badge, tooltip and table, never carried by color alone.

## Accessibility

- The root is a `<figure>` named by a concise summary (`Schedule from …, 5 tasks, 1 milestone, 1 at risk, today is …`).
- Every bar and milestone is a real `<button>` with a full `aria-label` (label, dates, progress, status, assignee), reachable with `Tab`, with a visible `focus-visible` ring. There are no fake progressbar roles: a bar is a time span.
- A visually hidden `Table` (Task / Start / End / Progress / Status) carries the same data in reading order.
- Today's marker only appears when today falls inside the ranged window.
- Decorative gridlines, the today line and dependency elbows are `aria-hidden`.

## Responsive

- Below 640px the label column moves above each bar (two-line rows) and the timeline keeps a 28rem minimum inside an `overflow-x-auto` container, so ticks stay legible instead of squishing. The page itself never scrolls horizontally.
- 640px and up uses a fixed 11rem label column with a single-row layout.

## Motion

- Bar progress and status colors transition at the layout duration on `--ease-smooth`; hover tints rows at the micro duration. Eased tweens only — no springs.
- `prefers-reduced-motion` is honoured globally, and the progress fill explicitly drops its transition.

- Rows fade in with a capped stagger and progress fills grow on mount, then tween as progress changes; bar and milestone hit areas are 44px. All collapse under `prefers-reduced-motion`.

## When to use

- Phase plans, release schedules and any timeline where start/end dates matter.
- Work with dependencies, milestones or per-task completion.

## When not to use

- For a single progress value — use Progress or Radial Progress.
- For a chronological event feed without durations — use Timeline.

## Related

- [`timeline`](#/docs/timeline) — Timeline
- [`progress`](#/docs/progress) — Progress
- [`table`](#/docs/table) — Table
