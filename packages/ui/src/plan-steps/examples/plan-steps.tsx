import * as React from "react"

import { PlanProgress } from "@kumi/ui/plan-progress"
import { PlanSteps, type PlanStep } from "@kumi/ui/plan-steps"

const INITIAL: PlanStep[] = [
  { id: "s1", label: "Explore repository", state: "done", detail: "0.8s" },
  { id: "s2", label: "Identify affected files", state: "done", detail: "1.1s" },
  { id: "s3", label: "Generate implementation plan", state: "running" },
  { id: "s4", label: "Implement changes", state: "pending" },
  { id: "s5", label: "Validate and review", state: "pending" },
]

const LOOP_MS = 2600

/* Living demo loop: completes the next open step every 2.6s and restarts once
   all are done. Hover/focus pauses it, checking a step hands over, reduced
   motion never starts it. */
function useLivingLoop(tick: () => void, intervalMs = LOOP_MS) {
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (engaged || paused || reduced) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, reduced, intervalMs])

  return {
    handOver: () => setEngaged(true),
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export default function PlanStepsDemo() {
  const [steps, setSteps] = React.useState(INITIAL)
  const { handOver, pauseProps } = useLivingLoop(() =>
    setSteps((current) => {
      const nextIndex = current.findIndex((step) => step.state !== "done")
      if (nextIndex < 0) return INITIAL
      return current.map((step, index) =>
        index === nextIndex ? { ...step, state: "done" } : step,
      )
    }),
  )
  const done = steps.filter((step) => step.state === "done").length
  const current = steps.find((step) => step.state === "running") ?? steps.find((step) => step.state === "pending")

  return (
    <div className="flex w-full max-w-md flex-col gap-3" {...pauseProps}>
      <PlanProgress
        title="Checkout refactor"
        done={done}
        total={steps.length}
        currentStep={current?.label}
      />
      <PlanSteps
        steps={steps}
        onStepToggle={(id, checked) => {
          handOver()
          setSteps((currentSteps) =>
            currentSteps.map((step) =>
              step.id === id
                ? { ...step, state: checked ? "done" : "pending" }
                : step,
            ),
          )
        }}
      />
    </div>
  )
}
