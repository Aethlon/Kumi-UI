# Task queue panel

Queued tasks in dispatch order: position numbers, priority badges, assignee marks, wait times and a per-task remove control.

## Installation

```bash
npx shadcn@latest add @kumi/task-queue-panel
```

## Usage

```tsx
import { TaskQueuePanel } from "@kumi/ui/task-queue-panel"

export default function Demo() {
  return (
    <TaskQueuePanel
      tasks={[
        { id: "t1", title: "Wire the theme toggles", priority: "high", assignee: "Builder", wait: "02:14" },
      ]}
      onRemove={(task) => removeTask(task.id)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tasks` | `QueuedTask[]` | — | Tasks in dispatch order (`priority`, `assignee`, `wait`, `detail` optional) |
| `onRemove` | `(task) => void` | — | Fired by each row's remove button; omit for built-in removal |
| `onClear` | `() => void` | — | Fired by Clear (shown with 2+ tasks); omit for built-in clearing |
| `onSelectTask` | `(task) => void` | — | Makes task titles buttons |
| `emptyTitle` / `emptyDetail` | `string` | `"Queue is empty"` … | Empty-state copy |
| `variant` | `default \| quiet` | `default` | Card surface or borderless |

## Accessibility

- Remove and Clear are real buttons with task-specific labels ("Remove Wire the theme toggles").
- Assignee marks are decorative; the assignee name is supplied as screen-reader text.
- The ordered list conveys dispatch position; priority is text on a badge, never colour alone.

## When to use

- The waiting side of a dispatcher console, beside `task-dispatcher`.

## When not to use

- Finished or running tasks — use `run-list` for run history.

## Related

- [`task-dispatcher`](#/docs/task-dispatcher) — Task dispatcher
- [`run-list`](#/docs/run-list) — Run list
