import * as React from "react"

import { TodoBoard, type TodoTask } from "@kumi/ui/todo-board"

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

const INITIAL: TodoTask[] = [
  { id: "t1", title: "Draft release notes", column: "todo", detail: "T-1042" },
  { id: "t2", title: "Fix flaky checkout test", column: "doing", detail: "T-1038" },
  { id: "t3", title: "Rotate API keys", column: "done", detail: "T-1017" },
  { id: "t4", title: "Backfill search index", column: "todo", detail: "T-1045" },
]

export default function TodoBoardDemo() {
  const [tasks, setTasks] = React.useState(INITIAL)

  const living = useLivingDemo(() =>
    setTasks((current) =>
      current.map((task) =>
        task.id === "t1"
          ? { ...task, column: task.column === "done" ? "todo" : "done" }
          : task,
      ),
    ),
  )

  return (
    <div
      data-autoplay={living.status}
      onPointerDownCapture={living.handOver}
      {...living.pauseProps}
    >
      <TodoBoard
        title="Sprint board"
        tasks={tasks}
        onToggle={(id, done) => {
          living.handOver()
          setTasks((current) =>
            current.map((task) =>
              task.id === id ? { ...task, column: done ? "done" : "todo" } : task,
            ),
          )
        }}
      />
    </div>
  )
}
