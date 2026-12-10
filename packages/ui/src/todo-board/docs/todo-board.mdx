# Todo Board

Mini to-do / doing / done board. Each task carries a checkbox; checking it reports `onToggle(id, true)` and the caller moves the task to Done (unchecking returns it to To do). Columns stack to a single column on narrow screens, so it stays usable at 390px.

## Installation

```bash
npx shadcn@latest add @kumi/todo-board
```

## Usage

```tsx
import { TodoBoard } from "@kumi/ui/todo-board"

<TodoBoard
  tasks={[
    { id: "t1", title: "Draft release notes", column: "todo", detail: "T-1042" },
    { id: "t2", title: "Fix flaky test", column: "doing" },
  ]}
  onToggle={(id, done) => moveTask(id, done ? "done" : "todo")}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | `"Tasks"` | Board heading and `aria-label` |
| `tasks` | `TodoTask[]` | — | Tasks with `column: "todo" \| "doing" \| "done"`, optional dotmatrix `detail` |
| `onToggle` | `(id, done) => void` | — | When set, task checkboxes are enabled and report flips |
| `variant` | `"card" \| "plain"` | `"card"` | `plain` drops the card chrome |
| `className` | string | — | Merged after the component classes |

## Variants

- `card` — opaque matte panel (`rounded-2xl`, hairline border).
- `plain` — bare board for embedding.

## Accessibility

- Column counts are badges with spoken labels (`"2 tasks in To do"`).
- Tasks are real checkboxes: Tab + Space toggles, and state is also written out (`sr-only` column word).
- Without `onToggle`, checkboxes render disabled but fully readable.
- Empty columns announce themselves with a muted "Nothing here" well.

## Motion

- Each column list stages its rows in (`s02-list-in`), so a task moving columns re-enters with a short eased reveal instead of teleporting.
- Column count badges roll in on change (keyed 240ms tween); row hover/active tints ease over `--duration-micro`.
- Checkbox hit areas reach 44px on touch and the checked check pops with `s02-check-pop`.
- `prefers-reduced-motion` collapses every animation to its final state.

## When to use

- A small personal/agent task board where checking an item is the whole interaction.

## When not to use

- Read-only status overview across arbitrary columns — `task-board`.
- Dragging cards between columns — `kanban-board`.
