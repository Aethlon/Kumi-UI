import * as React from "react"

import { PlanView, type PlanViewStep } from "@kumi/ui/plan-view"

const INITIAL: PlanViewStep[] = [
  { id: "s1", label: "Explore repository", state: "done", detail: "0.8s" },
  { id: "s2", label: "Identify affected files", state: "done", detail: "1.1s" },
  { id: "s3", label: "Generate implementation plan", state: "running" },
  { id: "s4", label: "Implement changes", state: "pending" },
  { id: "s5", label: "Validate and review", state: "pending" },
]

const LOOP_MS = 2600

/* Living demo loop: completes the next open step every 2.6s and restarts once
   all are done, so the status pill and bar advance together. Hover/focus pauses
   it, checking a step hands over, reduced motion never starts it. */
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

export default function PlanViewDemo() {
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

  return (
    <div className="w-full" {...pauseProps}>
      <PlanView
        title="Checkout refactor"
        planId="#P-1042"
        subtitle="Agent run · eu-west"
        meta="ETA 09:41 · 2 agents"
        steps={steps}
        onStepToggle={(id, done) => {
          handOver()
          setSteps((current) =>
            current.map((step) =>
              step.id === id ? { ...step, state: done ? "done" : "pending" } : step,
            ),
          )
        }}
      />
    </div>
  )
}
