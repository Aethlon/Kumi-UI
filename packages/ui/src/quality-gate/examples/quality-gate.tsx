import * as React from "react"

import { QualityGate, type QualityCheck } from "@kumi/ui/quality-gate"

const INITIAL: QualityCheck[] = [
  { label: "Type checking", status: "pass", detail: "0 ERRORS" },
  { label: "Lint", status: "pass" },
  { label: "Tests", status: "pending", detail: "42/48" },
]

const CYCLE: Array<{ status: QualityCheck["status"]; detail?: string }> = [
  { status: "pending", detail: "42/48" },
  { status: "pass", detail: "48/48" },
  { status: "fail", detail: "43/48" },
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

export default function QualityGateDemo() {
  const [phase, setPhase] = React.useState(0)
  const tick = React.useCallback(() => setPhase((current) => (current + 1) % CYCLE.length), [])
  const { loopProps } = useLivingLoop(tick)

  const checks = INITIAL.map((check) =>
    check.label === "Tests" ? { ...check, ...CYCLE[phase] } : check,
  )

  const rerun = () => setPhase(1)

  return (
    <div className="flex w-full max-w-md flex-col gap-2" {...loopProps}>
      <QualityGate checks={checks} onRerun={rerun} />
    </div>
  )
}
