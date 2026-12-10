import * as React from "react"

import { Button } from "@kumi/ui/button"
import { PlanVsActual } from "@kumi/ui/plan-vs-actual"

const BASE = [
  { id: "1", label: "Index AST & routes", plannedSeconds: 6, actualSeconds: 5 },
  { id: "2", label: "Refactor token layer", plannedSeconds: 12, actualSeconds: 18 },
  { id: "3", label: "Run typecheck & tests", plannedSeconds: 15, actualSeconds: 14 },
  { id: "4", label: "Build production bundle", plannedSeconds: 8, actualSeconds: 11 },
]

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

export default function PlanVsActualDemo() {
  const [onPlan, setOnPlan] = React.useState(false)
  const tick = React.useCallback(() => setOnPlan((value) => !value), [])
  const { loopProps } = useLivingLoop(tick)
  const steps = BASE.map((step) => ({
    ...step,
    actualSeconds: onPlan ? step.plannedSeconds : step.actualSeconds,
  }))

  return (
    <div className="flex w-full max-w-xl flex-col gap-3" {...loopProps}>
      <PlanVsActual steps={steps} />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setOnPlan((value) => !value)}
        >
          {onPlan ? "Show overruns" : "Show on-plan run"}
        </Button>
        <p
          aria-live="polite"
          className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
        >
          {onPlan ? "Actuals match plan" : "Two steps overran"}
        </p>
      </div>
    </div>
  )
}
