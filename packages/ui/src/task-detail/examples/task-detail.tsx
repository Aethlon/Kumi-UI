import * as React from "react"

import { Button } from "@kumi/ui/button"
import { TaskDetail } from "@kumi/ui/task-detail"
import { TaskMeta } from "@kumi/ui/task-meta"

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

export default function TaskDetailDemo() {
  const [done, setDone] = React.useState(false)
  const living = useLivingDemo(() => setDone((value) => !value))

  return (
    <div
      data-autoplay={living.status}
      onPointerDownCapture={living.handOver}
      {...living.pauseProps}
    >
      <TaskDetail
        title="Rotate API keys"
        taskId="T-1042"
        description="Regenerate the production keys, update the vault copies, and confirm the deploy picked them up."
        status={done ? "done" : "doing"}
        meta={
          <TaskMeta
            variant="plain"
            assignee="atlas"
            due="Fri 17:00"
            priority="high"
            status={done ? "done" : "in progress"}
          />
        }
        primaryActionLabel={done ? "Reopen task" : "Mark done"}
        onPrimaryAction={() => setDone((value) => !value)}
      >
        <Button variant="ghost" size="sm" disabled={done} onClick={living.handOver}>
          Add note
        </Button>
      </TaskDetail>
    </div>
  )
}
