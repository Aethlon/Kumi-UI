# Agent queue

Worker slots and a priority queue, with a depth chart over time. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/agent-queue
```

## Usage

```tsx
import { AgentQueue, type AgentQueueJob, type AgentQueueWorker } from "@kumi/ui/agent-queue"

export default function AgentQueueDemo() {
  const [workers, setWorkers] = React.useState(INITIAL_WORKERS)
  const [queue, setQueue] = React.useState(INITIAL_QUEUE)

  function dispatchNext() {
    const workerIndex = workers.findIndex((worker) => !worker.busy)
    const next = queue[0]
    if (workerIndex < 0 || !next) return
    setWorkers((current) =>
      current.map((worker, index) =>
        index === workerIndex
          ? { ...worker, busy: true, job: next.label, progress: 0 }
          : worker,
      ),
    )
    setQueue((current) => current.slice(1))
  }

  return (
    <div className="flex w-full max-w-3xl flex-col items-start gap-3">
      <Button type="button" variant="secondary" size="sm" onClick={dispatchNext}>
        Dispatch next job
      </Button>
      <AgentQueue
        workers={workers}
        queue={queue}
        depthHistory={[2, 4, 3, 6, 5, 7, 4, 6, 5, 3]}
      />
    </div>
  )
}
```

## API

- `className` — string. Additional classes merged onto the root element.
- `children` — ReactNode. Content rendered inside the component, where it accepts children.
- Native props — standard HTML attributes for the underlying element (such as `id`, `aria-label`, and event handlers) are forwarded where the component renders a native element.

## Accessibility

- Run state is written out in text (running, paused, blocked, done) — never color alone.
- Approve / deny actions are real buttons reachable with Tab and operable with Enter or Space.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Reach decision actions (approve, deny, undo).

## Motion

- The queue depth trace draws once on mount (`pathLength` 0 → 1 over 600ms `--ease-smooth`) with its area fading in; it never loops.
- Queued jobs animate in and out with `AnimatePresence` + layout tweens, so a dispatched job leaves before it unmounts.
- Worker progress fills tween width over 500ms; the concurrency stepper and pause control press with `active:scale`, keep focus rings and grow to 44px under coarse pointers.
- KPI numbers pop on change; `prefers-reduced-motion` drops layout/draw tweens and renders final values immediately.

## Color

- Worker progress is `--rx-sky` while running and `--rx-amber` when paused; the printed percentage or "Paused"/"Idle" word always accompanies it.
- Priority chips keep their telemetry hue with the priority word; Done/Failed KPIs are emerald/rose with printed labels. The depth trace stays `--rx-violet` as the queue data series.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-recap`](#/docs/agent-recap) — Agent recap
- [`agent-steering`](#/docs/agent-steering) — Agent steering
