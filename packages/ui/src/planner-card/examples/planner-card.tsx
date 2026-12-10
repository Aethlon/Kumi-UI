import * as React from "react"

import { Button } from "@kumi/ui/button"
import { PlannerCard, type PlannerCardStep } from "@kumi/ui/planner-card"

const INITIAL: PlannerCardStep[] = [
  { id: "s1", title: "Inspect the diff", status: "done" },
  { id: "s2", title: "Patch rounding", status: "running" },
  { id: "s3", title: "Run the suite", status: "pending" },
  { id: "s4", title: "Draft the note", status: "pending" },
]

function advance(steps: PlannerCardStep[]): PlannerCardStep[] {
  const runningIndex = steps.findIndex((s) => s.status === "running")
  const next = steps.map((s, i) =>
    i === runningIndex ? { ...s, status: "done" as const } : s,
  )
  const pendingIndex = next.findIndex((s, i) => i > runningIndex && s.status === "pending")
  if (pendingIndex >= 0) {
    next[pendingIndex] = { ...next[pendingIndex], status: "running" as const }
  }
  return next
}

/* Living example: a calm deterministic loop of the primary state change.
   Pauses on hover/focus, hands over permanently on interaction, and never
   runs under prefers-reduced-motion (the static phase renders instead). */
function useLivingLoop(tick: (() => void) | null, intervalMs = 2600) {
  const [held, setHeld] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  React.useEffect(() => {
    if (!tick || held || handedOver || reducedMotion) return
    const id = window.setInterval(tick, intervalMs)
    return () => window.clearInterval(id)
  }, [tick, held, handedOver, reducedMotion, intervalMs])

  return {
    loopProps: {
      onMouseEnter: () => setHeld(true),
      onMouseLeave: () => setHeld(false),
      onFocusCapture: () => setHeld(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false)
      },
      onPointerDown: () => setHandedOver(true),
      onKeyDown: () => setHandedOver(true),
    },
  }
}

export function PlannerCardExample() {
  const [steps, setSteps] = React.useState(INITIAL)
  const tick = React.useCallback(
    () =>
      setSteps((prev) =>
        prev.every((step) => step.status === "done") ? INITIAL : advance(prev),
      ),
    [],
  )
  const { loopProps } = useLivingLoop(tick)

  return (
    <div className="flex w-full max-w-sm flex-col gap-2" {...loopProps}>
      <PlannerCard title="Release plan" steps={steps} onAdvanceStep={() => setSteps(advance)} />
      <div className="flex gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => setSteps(INITIAL)}>
          Reset plan
        </Button>
      </div>
    </div>
  )
}

export default PlannerCardExample
