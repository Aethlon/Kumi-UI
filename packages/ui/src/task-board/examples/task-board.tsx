import * as React from "react"

import { TaskBoard } from "@kumi/ui/task-board"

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

const BACKLOG = [
  { id: "t1", title: "Audit retry token limits", meta: "T-1042", assignee: "atlas" },
  { id: "t2", title: "Add usage export", meta: "T-1045", assignee: "scout" },
]
const ACTIVE = [{ id: "t3", title: "Checkout refactor", meta: "T-1038 · due 17:00", assignee: "relay" }]
const REVIEW = [{ id: "t4", title: "Rotate API keys", meta: "T-1017", assignee: "atlas" }]
const INCOMING = { id: "t5", title: "Polish empty states", meta: "T-1051", assignee: "relay" }

export default function TaskBoardDemo() {
  const [moved, setMoved] = React.useState(false)
  const living = useLivingDemo(() => setMoved((value) => !value))

  return (
    <div
      data-autoplay={living.status}
      onPointerDownCapture={living.handOver}
      {...living.pauseProps}
    >
      <TaskBoard
        title="Release board"
        columns={[
          { id: "backlog", title: "Backlog", tasks: moved ? [...BACKLOG, INCOMING] : BACKLOG },
          { id: "active", title: "In progress", tasks: moved ? [...ACTIVE, ...REVIEW] : ACTIVE },
          { id: "review", title: "Review", tasks: moved ? [] : REVIEW },
        ]}
      />
    </div>
  )
}
