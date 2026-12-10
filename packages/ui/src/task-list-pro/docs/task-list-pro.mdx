# Task List Pro

Dense task rows: completion checkbox, priority flag with written word, due time, and assignee initials chip. Optional selection makes titles real buttons.

## Installation

```bash
npx shadcn@latest add @kumi/task-list-pro
```

## Usage

```tsx
import { TaskListPro } from "@kumi/ui/task-list-pro"

<TaskListPro
  title="Today"
  tasks={[
    { id: "t1", title: "Rotate API keys", priority: "urgent", due: "12:00", assignee: "Atlas Relay" },
  ]}
  onToggle={(id, done) => updateTask(id, { done })}
  onSelect={(id) => setSelectedId(id)}
  selectedId={selectedId}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | — | Heading plus a dotmatrix `done/total` count |
| `tasks` | `TaskListItem[]` | — | Rows with `priority`, optional `done`, `assignee`, `due` |
| `onToggle` | `(id, done) => void` | — | When set, completion checkboxes are enabled |
| `onSelect` | `(id) => void` | — | When set, titles become buttons |
| `selectedId` | string | — | Row highlighted and marked `aria-current` |
| `variant` | `"card" \| "plain"` | `"card"` | `plain` drops the card chrome |
| `className` | string | — | Merged after the component classes |

## Variants

- `card` — opaque matte panel (`rounded-2xl`, hairline border).
- `plain` — bare list for embedding in a detail panel.
- Priority tones (`low`/`normal` muted, `high` amber, `urgent` rose) come from `taskPriorityVariants` and always pair the flag icon with the written priority word.

## Accessibility

- Priority is a written word (visually collapsed to the flag below 420px, with an `sr-only` word always present) — never color alone.
- Checkboxes and title buttons are native controls with visible focus rings; the selected row carries `aria-current="true"`.
- The assignee chip exposes the full name via `aria-label`.

## Motion

- Rows stage in on mount (`s02-list-in`, ≤290ms total); hover, press and selection tint all ease over `--duration-micro` with `--ease-snappy`.
- The selected row switches from a plain tint to a brand inset edge (`shadow-[inset_2px_0_0_var(--brand)]`) with a transition instead of snapping.
- The `done/total` counter is a polite live region and rolls in on change (keyed 240ms tween).
- Checkbox hit areas reach 44px on touch and title buttons are 44px tall on small screens.
- `prefers-reduced-motion` collapses every transition and animation to its final state.

## When to use

- A compact, scannable task list where priority and ownership matter more than descriptions.

## When not to use

- Columnar status overview — `task-board`. A single task's full detail — `task-detail`.
