# Task dispatcher

Dispatch controls for a task queue: live queue depth, a capacity stepper, pause/resume and a Dispatch next action with a dotmatrix readout.

## Installation

```bash
npx shadcn@latest add @kumi/task-dispatcher
```

## Usage

```tsx
import { TaskDispatcher } from "@kumi/ui/task-dispatcher"

export default function Demo() {
  return (
    <TaskDispatcher
      queueDepth={4}
      capacity={3}
      runningCount={2}
      onDispatch={() => dispatchNext()}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `queueDepth` / `defaultQueueDepth` | `number` | `0` | Controlled or initial waiting count |
| `capacity` / `defaultCapacity` | `number` | `3` | Worker concurrency, clamped 1–16 |
| `runningCount` | `number` | `0` | Drives the header status pill |
| `paused` / `defaultPaused` | `boolean` | `false` | Controlled or initial paused state |
| `onDispatch` | `() => void` | — | Fired by Dispatch next (disabled when paused or empty) |
| `onPausedChange` / `onCapacityChange` | `(value) => void` | — | Control callbacks |
| `dispatchLabel` | `string` | `"Dispatch next"` | Primary button label |
| `variant` | `default \| quiet` | `default` | Card surface or borderless |

## Accessibility

- Capacity steppers are labelled buttons; the live readout announces depth, dispatched count and capacity.
- Dispatch disables itself while paused or when the queue is empty, rather than failing silently.
- Progress depth carries an accessible label with both numbers; motion stops under reduced motion.

## Motion

- Depth and capacity readouts roll in on change (keyed 240ms eased tween); the progress fill tweens its width through the Progress primitive.
- Pause/resume swaps the icon with a check-pop and dims the meter with a 200ms opacity tween.
- Steppers and action buttons keep 44px touch targets on small screens; steppers press with `active:scale-90`.
- `prefers-reduced-motion` collapses every animation to its final state.

## When to use

- Operating a live queue from a supervisor or worker console.

## When not to use

- Listing the queued tasks themselves — use `task-queue-panel` beside it.

## Related

- [`task-queue-panel`](#/docs/task-queue-panel) — Task queue panel
- [`task-router`](#/docs/task-router) — Task router
