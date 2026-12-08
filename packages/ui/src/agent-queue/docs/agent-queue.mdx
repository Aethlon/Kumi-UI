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

- State morphs (pending → approved, running → complete) fade and shift a few pixels with ease-smooth.
- Spinners and breathing dots are the only continuous motion, and they stop when the state settles.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`agent-recap`](#/docs/agent-recap) — Agent recap
- [`agent-steering`](#/docs/agent-steering) — Agent steering
