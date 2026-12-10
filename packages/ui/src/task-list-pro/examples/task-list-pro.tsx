import * as React from "react"

import { TaskListPro, type TaskListItem } from "@kumi/ui/task-list-pro"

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

const INITIAL: TaskListItem[] = [
  { id: "t1", title: "Rotate API keys", priority: "urgent", due: "12:00", assignee: "Atlas Relay" },
  { id: "t2", title: "Fix flaky checkout test", priority: "high", due: "17:00", assignee: "Scout" },
  { id: "t3", title: "Draft release notes", priority: "normal", assignee: "Atlas Relay" },
  { id: "t4", title: "Backfill search index", priority: "low", done: true, assignee: "Relay" },
]

export default function TaskListProDemo() {
  const [tasks, setTasks] = React.useState(INITIAL)
  const [selectedId, setSelectedId] = React.useState<string | undefined>("t2")
  const selected = tasks.find((task) => task.id === selectedId)

  const living = useLivingDemo(() =>
    setTasks((current) =>
      current.map((task) =>
        task.id === "t2" ? { ...task, done: !task.done } : task,
      ),
    ),
  )

  return (
    <div
      data-autoplay={living.status}
      onPointerDownCapture={living.handOver}
      {...living.pauseProps}
      className="flex w-full max-w-lg flex-col gap-2"
    >
      <TaskListPro
        title="Today"
        tasks={tasks}
        selectedId={selectedId}
        onSelect={(id) => {
          living.handOver()
          setSelectedId(id)
        }}
        onToggle={(id, done) => {
          living.handOver()
          setTasks((current) =>
            current.map((task) => (task.id === id ? { ...task, done } : task)),
          )
        }}
      />
      <p className="px-1 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        {selected ? `selected: ${selected.title}` : "no selection"}
      </p>
    </div>
  )
}
