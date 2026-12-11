# Worker View

A fleet list: each worker shows a presence dot, status badge, role, task count and a load bar. Load warms to amber then rose as a worker saturates; offline workers read rose.

## Installation

```bash
npx shadcn@latest add @kumi/worker-view
```

## Usage

```tsx
import { WorkerView } from "@kumi/ui/worker-view"

export function WorkersDemo() {
  return (
    <WorkerView
      workers={[
        { id: "w-1", name: "worker-1", role: "emails", status: "busy", load: 64, tasks: 3 },
      ]}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `workers` | `WorkerViewWorker[]` | `[]` | Workers with `load` (0–100), optional `role`, `tasks`, `status` |
| `title` | `string` | `"Workers"` | Card heading; header also shows an online count |
| `emptyLabel` | `string` | `"No workers"` | Empty-state copy |
| `variant` / `size` | `cva` | `default` / `md` | Card shell and padding |

## Accessibility

- Load bars are `Progress` roots labelled per worker (`"<name> load <n> percent"`).
- Presence dot is decorative (`aria-hidden`); status is always also spelled out in the badge.

## Motion

- Bar fills ease with the smooth token; worker rows stagger in once (`s02-list-in`, ≤300ms); the online count, load readout and status badge re-key with a check pop when they change, and a busy worker's dot pulses (motion-safe only) beside its printed status word. Under `prefers-reduced-motion` every transition is removed.

## When to use

- Queue workers, build agents, edge nodes — anywhere load is the headline.

## When not to use

- Backlog depth without workers — use `QueueView`.
