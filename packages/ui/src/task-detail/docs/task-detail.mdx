# Task Detail

Single-task detail panel: title with a status pill, description, a metadata slot, and an action row. Compose `<TaskMeta variant="plain" />` into `meta` for the dotmatrix grid.

## Installation

```bash
npx shadcn@latest add @kumi/task-detail
```

## Usage

```tsx
import { TaskDetail } from "@kumi/ui/task-detail"
import { TaskMeta } from "@kumi/ui/task-meta"

<TaskDetail
  title="Rotate API keys"
  taskId="T-1042"
  description="Regenerate the production keys and update the vault copies."
  status="doing"
  meta={<TaskMeta variant="plain" assignee="atlas" due="Fri 17:00" />}
  primaryActionLabel="Mark done"
  onPrimaryAction={() => completeTask()}
/>
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | string | — | Task heading and `aria-label` |
| `description` | string | — | Secondary copy under the title |
| `status` | `"todo" \| "doing" \| "done" \| "blocked"` | `"todo"` | Status pill (word + tone, never color alone) |
| `taskId` | string | — | Telemetry id next to the title |
| `meta` | ReactNode | — | Metadata block, typically `<TaskMeta variant="plain" />` |
| `actions` | ReactNode | — | Custom action row; replaces the built-in primary action |
| `primaryActionLabel` | string | `"Mark done"` when `onPrimaryAction` is set | Built-in action label |
| `onPrimaryAction` | `() => void` | — | Built-in action handler |
| `children` | ReactNode | — | Extra content between meta and actions |
| `variant` | `"card" \| "plain"` | `"card"` | `plain` drops the card chrome |
| `className` | string | — | Merged after the component classes |

## Variants

- `card` — opaque matte panel (`rounded-2xl`, hairline border) with hairline dividers between sections.
- `plain` — bare column for embedding.

## Accessibility

- The panel is a labelled `section`; the title is a real heading (`h3`).
- Status is a written word, and actions are real `Button`s with visible focus rings.

## Motion

- The status pill re-settles on change with a 240ms eased tween (`motion-safe` keyframe), and its tone transitions over 200ms.
- The meta and action rows are inline reveals: `grid-template-rows` animates `0fr → 1fr` with opacity from the open state, so they enter and leave instead of snapping.
- Primary action gets 44px touch height, press feedback (`active:scale-[0.98]`), and a 200ms hover tween from the Button primitive.
- `prefers-reduced-motion` collapses every transition and animation to its final state.

## When to use

- Opening one task from a list/board into a focused detail view.

## When not to use

- Just the metadata grid — `task-meta`. A list of tasks — `task-list-pro`.
