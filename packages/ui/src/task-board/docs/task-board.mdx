# Task Board

View-only kanban-lite: titled columns with dotmatrix counts and static task cards. Cards are deliberately **not draggable** and have no move controls — this is a status overview, not an editor.

## Installation

```bash
npx shadcn@latest add @kumi/task-board
```

## Usage

```tsx
import { TaskBoard } from "@kumi/ui/task-board"

<TaskBoard
  columns={[
    { id: "backlog", title: "Backlog", tasks: [{ id: "t1", title: "Audit limits", meta: "T-1042" }] },
    { id: "review", title: "Review", tasks: [] },
  ]}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Task board"` | Board heading and `aria-label` |
| `columns` | `TaskBoardColumn[]` | — | Columns of `TaskBoardCard` (`title`, optional `meta`/`assignee` in dotmatrix) |
| `variant` | `"card" \| "plain"` | `"card"` | `plain` drops the card chrome |
| `className` | string | — | Merged after the component classes |

## Variants

- `card` — opaque matte panel (`rounded-2xl`, hairline border); columns are muted wells.
- `plain` — bare board for embedding.

## Accessibility

- Each column is a labelled list (`aria-label="<column> tasks"`) with a spoken count badge.
- Nothing is interactive, so there is no keyboard contract to fulfil; empty columns show a "No tasks" well.

## Motion

- Columns and cards stage in on mount (`s02-list-in`, ≤290ms total) and card hover lifts 1px with an eased `--ease-snappy` tween.
- Column counts and the board total roll in when their value changes (keyed 240ms tween); `prefers-reduced-motion` collapses every animation to its final state.

## When to use

- A read-only status snapshot: dashboards, agent run summaries, release overviews. Columns stack below `720px`, so it works at 390px.

## When not to use

- Moving cards between columns by drag or keyboard — `kanban-board`.
- Check-off interaction that moves a task to Done — `todo-board`.
