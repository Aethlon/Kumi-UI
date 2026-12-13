# Launch Plan

A grouped task table for launches and roadmaps: team sections, owners with avatars, status pills, priorities, sparkline progress, due dates and per-row Open actions — with built-in search and team filtering.

## When to use

- Use it for launch plans, roadmaps and cross-team task boards where each task has an owner, status and deadline.
- Do not use it for a single run's steps (use Run Timeline or Task Checklist) or a dense data grid with editing (use a data table).

## Install

Registry (copy-in source):

```bash
npx shadcn@latest add @kumi/launch-plan
```

## Usage

```tsx
import { LaunchPlan } from "@kumi/ui/launch-plan"

export function Q3Plan() {
  return (
    <LaunchPlan
      title="Q3 launch plan"
      groups={[
        {
          id: "design",
          label: "Design",
          tone: "emerald",
          tasks: [
            {
              id: "usage-export",
              title: "Usage export",
              detail: "CSV and API",
              owner: { name: "Marco Diaz", email: "marco.diaz@acme.com" },
              status: "not-started",
              priority: "low",
              progress: [2, 3, 3, 4, 6, 8],
              due: "Aug 1",
            },
          ],
        },
      ]}
      onOpen={(task) => openTask(task.id)}
    />
  )
}
```

Search filters tasks by title, detail and owner; the team select filters whole groups. Empty groups are hidden automatically.

**Interactions:** drag a task row by its grip onto another team to move it (the target section highlights), click a status pill to cycle Not started → In progress → In review → Done → Blocked, and click the priority label to cycle Low → Medium → High. Changes fire `onTasksChange` with the next groups array — persist it there, or let the component's internal state carry the demo.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `groups` | `LaunchPlanGroup[]` | `—` | Grouped tasks to render. |
| `title` | `ReactNode` | `"Launch plan"` | Card title. |
| `allTeamsLabel` | `string` | `"All teams"` | Label for the unfiltered team option. |
| `onOpen` | `(task) => void` | `—` | Fired by each row's Open button. |
| `onTasksChange` | `(groups) => void` | `—` | Fired after a drag-move, status cycle or priority cycle. |
| `variant` | `"default" \| "quiet"` | `"default"` | Card chrome, or quiet for embedding. |
| `size` | `"sm" \| "md"` | `"md"` | Density. |
| className | string | — | Merged after the component classes |

### Group and task fields

| Field | Type | Description |
| --- | --- | --- |
| `group.id / label` | `string` | Section identity and heading. |
| `group.tone` | `"emerald" \| "violet" \| "rose" \| "sky" \| "amber"` | Section dot color. |
| `task.title / detail` | `string` | Task name and secondary line. |
| `task.owner` | `{ name, email? }` | Avatar initials are derived from the name. |
| `task.status` | `"not-started" \| "in-progress" \| "in-review" \| "blocked" \| "done"` | Pill (blocked/done/in-review) or plain text. |
| `task.priority` | `"low" \| "medium" \| "high"` | Muted priority label. |
| `task.progress` | `number[]` | Sparkline series (oldest first). |
| `task.due` | `string` | Due label, e.g. `"Aug 1"`. |

## Variants

- `variant="quiet"` drops the card chrome for embedding in a page surface.
- `size` adjusts density only; filtering and row semantics are identical.

## Accessibility

- Search is a labelled input (Escape clears); the team filter is a labelled native select.
- Status is always text (never colour alone); sparklines are decorative (`aria-hidden`) with the row's status/due carrying meaning.
- Rows wrap on narrow screens — at 390px each task stacks title, owner, then meta, with no horizontal scroll.
- Open buttons are 44px targets on touch sizes with visible focus rings.

## Do / Don't

- Do keep `progress` series short and monotonic-ish; sparklines read best as trend, not data.
- Do pass `onOpen` to route somewhere — the button is inert without it.
- Don't use it for live-updating run state (use Run Timeline); this is a planning snapshot.
