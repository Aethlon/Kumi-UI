# Task router

Routing rules summary: priority-ordered rules with their match condition, destination worker and an enable switch per rule.

## Installation

```bash
npx shadcn@latest add @kumi/task-router
```

## Usage

```tsx
import { TaskRouter } from "@kumi/ui/task-router"

export default function Demo() {
  return (
    <TaskRouter
      rules={[
        { id: "docs", name: "Docs to Archivist", condition: "path ends with .mdx", destination: "Archivist", matched: "128 today" },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rules` | `TaskRoutingRule[]` | — | Ordered rules; `priority` falls back to list position |
| `title` / `subtitle` | `string` | `"Task router"` / `"Routing rules · first match wins"` | Header copy |
| `onToggleRule` | `(id, enabled, rule) => void` | — | Controlled toggle callback; omit for built-in switch state |
| `variant` | `default \| quiet` | `default` | Card surface or borderless |
| `children` | `ReactNode` | — | Footer content under the rule list |

## Accessibility

- Each rule switch is the shared Base UI `Switch` (`role="switch"`, `aria-checked`) with a rule-specific label; Tab reaches it, Space/Enter toggles, and the thumb slides with an eased tween.
- Switch geometry follows the library lock: `h-5 w-9` track, `p-0.5`, `size-3.5` thumb, `translate-x-4`, with a 44px touch hit area.
- Disabled rules dim but stay readable, and the enabled count is written in text.

## Motion

- Rules stage in on mount (`s02-list-in`, ≤290ms total) and rows ease opacity/background over 200ms when a rule is disabled.
- The enabled count rolls in on change (keyed 240ms tween) and the switch thumb slides on `--ease-snappy`.
- `prefers-reduced-motion` collapses every transition and animation to its final state.

## When to use

- Showing how queued tasks will be routed before they are dispatched.

## When not to use

- Editing complex routing expressions — this is a summary, not a rule builder.

## Related

- [`task-dispatcher`](#/docs/task-dispatcher) — Task dispatcher
- [`task-assignment`](#/docs/task-assignment) — Task assignment
