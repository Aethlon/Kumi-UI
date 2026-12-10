# Queue View

Job queues as matte rows with a status badge, waiting depth against capacity, throughput per minute, and a depth bar that warms as the queue fills.

## Installation

```bash
npx shadcn@latest add @kumi/queue-view
```

## Usage

```tsx
import { QueueView } from "@kumi/ui/queue-view"

export function QueuesDemo() {
  return (
    <QueueView
      queues={[
        { id: "emails", name: "emails", depth: 42, capacity: 100, throughputPerMin: 18, status: "running" },
      ]}
      onDrain={(id) => drainQueue(id)}
    />
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `queues` | `QueueViewQueue[]` | `[]` | Queues with `depth`, optional `capacity`, `throughputPerMin` and `status` |
| `title` | `string` | `"Queues"` | Card heading |
| `onDrain` | `(queueId: string) => void` | — | When set, each non-empty queue shows a Drain button |
| `emptyLabel` | `string` | `"No queues"` | Empty-state copy |
| `variant` / `size` | `cva` | `default` / `md` | Card shell and padding |

## Accessibility

- Depth bars are `Progress` roots labelled per queue (`"<name> depth <n> percent"`).
- Status is text, not colour alone; Drain buttons carry `aria-label="Drain <name>"` and are real `Button`s.

## Motion

- Bar fills ease with the snappy token; under `prefers-reduced-motion` the fill transition is removed.

## When to use

- Worker dashboards, mail/image pipelines, any backlog you need to drain by hand.

## When not to use

- A single job's lifecycle — use `WorkerView` for the workers behind the queues.
