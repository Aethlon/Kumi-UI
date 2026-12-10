import * as React from "react"

import { TaskChecklist, type TaskStep } from "@kumi/ui/task-checklist"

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

const INITIAL_STEPS: TaskStep[] = [
  { label: "Explore repository", state: "done", detail: "0.8s" },
  { label: "Identify affected files", state: "done", detail: "1.1s" },
  { label: "Generate implementation plan", state: "running" },
  { label: "Implement changes", state: "pending" },
  { label: "Validate and review", state: "pending" },
]

export default function TaskChecklistDemo() {
  const [steps, setSteps] = React.useState(INITIAL_STEPS)
  const living = useLivingDemo(() =>
    setSteps((current) =>
      current.map((step, index) =>
        index === 3
          ? { ...step, state: step.state === "done" ? "pending" : "done" }
          : step,
      ),
    ),
  )

  return (
    <div
      data-autoplay={living.status}
      onPointerDownCapture={living.handOver}
      {...living.pauseProps}
    >
      <TaskChecklist
        steps={steps}
        onStepToggle={(index, done) => {
          living.handOver()
          setSteps((current) =>
            current.map((step, i) =>
              i === index ? { ...step, state: done ? "done" : "pending" } : step,
            ),
          )
        }}
      />
    </div>
  )
}
