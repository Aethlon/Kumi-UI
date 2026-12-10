import * as React from "react"

import { Button } from "@kumi/ui/button"
import { PlanProgress } from "@kumi/ui/plan-progress"

const STEPS = [
  "Explore repository",
  "Identify affected files",
  "Generate implementation plan",
  "Implement changes",
  "Validate and review",
]

const LOOP_MS = 2600

/* Living demo loop: advances the plan readout every 2.6s and wraps at the end.
   Hover/focus pauses it, any button hands over, reduced motion never starts it. */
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

export default function PlanProgressDemo() {
  const [done, setDone] = React.useState(2)
  const { handOver, pauseProps } = useLivingLoop(() =>
    setDone((value) => (value + 1) % (STEPS.length + 1)),
  )
  const complete = done >= STEPS.length

  return (
    <div className="flex w-full max-w-md flex-col gap-3" {...pauseProps}>
      <PlanProgress
        title="Checkout refactor"
        done={done}
        total={STEPS.length}
        currentStep={complete ? "All steps complete" : STEPS[done]}
      />
      <div className="flex gap-2">
        <Button
          size="sm"
          disabled={complete}
          onClick={() => {
            handOver()
            setDone((value) => Math.min(STEPS.length, value + 1))
          }}
        >
          Advance step
        </Button>
        <Button
          size="sm"
          variant="secondary"
          disabled={done === 0}
          onClick={() => {
            handOver()
            setDone(0)
          }}
        >
          Reset
        </Button>
      </div>
    </div>
  )
}
