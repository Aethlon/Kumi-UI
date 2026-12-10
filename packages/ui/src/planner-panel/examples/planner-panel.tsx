import * as React from "react"

import { Button } from "@kumi/ui/button"
import { PlannerPanel, type PlannerPanelStep } from "@kumi/ui/planner-panel"

const INITIAL: PlannerPanelStep[] = [
  { id: "s1", title: "Inspect the git diff", status: "done", owner: "Scout", meta: "0.9S" },
  { id: "s2", title: "Patch currency rounding", status: "running", owner: "Builder", meta: "2.4S" },
  { id: "s3", title: "Confirm totals with finance", status: "blocked", owner: "Checker", meta: "WAITING" },
  { id: "s4", title: "Draft the release note", status: "pending", owner: "Scribe" },
]

const SEQUENCE: PlannerPanelStep["status"][] = ["pending", "running", "blocked", "done", "failed"]

function nextStatus(status: PlannerPanelStep["status"]): PlannerPanelStep["status"] {
  const index = SEQUENCE.indexOf(status)
  return SEQUENCE[(index + 1) % SEQUENCE.length] ?? "pending"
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

export function PlannerPanelExample() {
  const [steps, setSteps] = React.useState(INITIAL)
  const cursorRef = React.useRef(1)

  const advance = (id: string) =>
    setSteps((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: nextStatus(s.status) } : s)),
    )

  const tick = React.useCallback(() => {
    cursorRef.current = (cursorRef.current + 1) % INITIAL.length
    const id = INITIAL[cursorRef.current]?.id
    if (id) {
      setSteps((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status: nextStatus(s.status) } : s)),
      )
    }
  }, [])
  const { loopProps } = useLivingLoop(tick)

  return (
    <div className="flex w-full max-w-xl flex-col gap-2" {...loopProps}>
      <PlannerPanel
        title="Release plan"
        subtitle="Advance a step to cycle pending, running, blocked, done, failed"
        steps={steps}
        onAdvanceStep={advance}
      />
      <div className="flex gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => setSteps(INITIAL)}>
          Reset plan
        </Button>
      </div>
    </div>
  )
}

export default PlannerPanelExample
