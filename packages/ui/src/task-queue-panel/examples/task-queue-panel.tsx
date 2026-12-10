import * as React from "react"

import { Button } from "@kumi/ui/button"
import { TaskQueuePanel, type QueuedTask } from "@kumi/ui/task-queue-panel"

/* Living demo: one calm state change every 2.6s, paused on hover/focus and
   handed over for good once the user interacts. Off under reduced motion. */
function useLivingDemo(tick: () => void, delay = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  React.useEffect(() => {
    if (reduced || paused || handedOver) return
    const timer = window.setInterval(() => tickRef.current(), delay)
    return () => window.clearInterval(timer)
  }, [delay, handedOver, paused, reduced])
  return {
    status: handedOver ? "handed-over" : reduced ? "reduced" : paused ? "paused" : "on",
    handOver: () => setHandedOver(true),
    pauseProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

const INITIAL_TASKS: QueuedTask[] = [
  { id: "t1", title: "Wire the theme toggles", detail: "settings.tsx", priority: "high", assignee: "Builder", wait: "02:14" },
  { id: "t2", title: "Map the call graph", detail: "repo scan", priority: "normal", assignee: "Explorer", wait: "01:02" },
  { id: "t3", title: "Archive stale branches", priority: "low", wait: "00:31" },
]

export default function TaskQueuePanelExample() {
  const [tasks, setTasks] = React.useState(INITIAL_TASKS)
  const [selected, setSelected] = React.useState("")

  // The next task in dispatch order floats to the back, so positions and the
  // count badge update calmly without destroying the queue.
  const living = useLivingDemo(() =>
    setTasks((current) => {
      const [first, ...rest] = current
      return first ? [...rest, first] : current
    }),
  )

  return (
    <div
      data-autoplay={living.status}
      onPointerDownCapture={living.handOver}
      {...living.pauseProps}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <TaskQueuePanel
        tasks={tasks}
        onRemove={(task) => {
          living.handOver()
          setTasks((current) => current.filter((item) => item.id !== task.id))
        }}
        onSelectTask={(task) => {
          living.handOver()
          setSelected(task.title)
        }}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p
          aria-live="polite"
          className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
        >
          {selected ? `Selected · ${selected}` : `${tasks.length} queued`}
        </p>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => {
            living.handOver()
            setTasks(INITIAL_TASKS)
          }}
          className="min-h-11 sm:min-h-7"
        >
          Reset queue
        </Button>
      </div>
    </div>
  )
}
