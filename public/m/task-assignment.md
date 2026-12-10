# Task assignment

Assignee picker row for one task: current owner with avatar and availability, plus selectable worker options with load meta.

## Installation

```bash
npx shadcn@latest add @kumi/task-assignment
```

## Usage

```tsx
import { TaskAssignment } from "@kumi/ui/task-assignment"

export default function Demo() {
  return (
    <TaskAssignment
      taskTitle="Wire the theme toggles"
      taskId="#T-482"
      assignees={[
        { id: "builder", name: "Builder", role: "Implementation", availability: "available", load: 1 },
        { id: "reviewer", name: "Reviewer", role: "Validation", availability: "available", load: 0 },
      ]}
      defaultValue="builder"
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `taskTitle` / `taskId` | `string` | — | Header task copy and dotmatrix id |
| `assignees` | `TaskAssignee[]` | — | Options with avatar, role, availability and load |
| `value` / `defaultValue` | `string \| null` | `null` | Controlled or initial assignee id |
| `onValueChange` | `(id \| null, assignee?) => void` | — | Fired on pick and on Unassign |
| `label` | `string` | `"Assignee"` | Header micro label |
| `disabled` | `boolean` | `false` | Disables every option; offline assignees are always disabled |
| `variant` / `size` | `default \| quiet` / `sm \| default` | `default` | Surface and header avatar size |

## Accessibility

- Options are toggle buttons (`aria-pressed`) in a labelled group; selected state is also a check glyph and filled surface, never colour alone.
- Offline workers render disabled with a text "offline" load line.
- Focus rings stay visible; transitions ease with `--ease-snappy` and stop under reduced motion.

## When to use

- Routing one task to a specific worker from a detail or queue view.

## When not to use

- Picking a person for a form field — use `assignee-select`.

## Related

- [`task-router`](#/docs/task-router) — Task router
- [`worker-row`](#/docs/worker-row) — Worker row
