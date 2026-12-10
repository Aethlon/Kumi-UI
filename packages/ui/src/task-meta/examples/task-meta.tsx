import * as React from "react"

import { TaskMeta } from "@kumi/ui/task-meta"

/* Living demo: one calm state change every 2.6s, paused on hover/focus and
   handed over for good once the user interacts. Off under reduced motion. */
function useLivingDemo(tick: () => void, delay = 2600) {
  const [paused, setPaused] = React.useState(false)
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const reduced =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  React.useEffect(() => {
    if (reduced || paused) return
    const timer = window.setInterval(() => tickRef.current(), delay)
    return () => window.clearInterval(timer)
  }, [delay, paused, reduced])
  return {
    status: reduced ? "reduced" : paused ? "paused" : "on",
    pauseProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

const STATUSES = ["queued", "in progress", "blocked", "done"]

export default function TaskMetaDemo() {
  const [statusIndex, setStatusIndex] = React.useState(0)
  const living = useLivingDemo(() => setStatusIndex((index) => (index + 1) % STATUSES.length))

  return (
    <div
      data-autoplay={living.status}
      {...living.pauseProps}
      className="flex w-full max-w-lg flex-col gap-3"
    >
      <TaskMeta
        taskId="T-1042"
        assignee="atlas"
        due="Fri 17:00"
        priority="high"
        status={STATUSES[statusIndex]}
        created="09:12"
        items={[{ label: "Estimate", value: "2h" }]}
      />
      <TaskMeta taskId="T-1043" variant="plain" />
    </div>
  )
}
