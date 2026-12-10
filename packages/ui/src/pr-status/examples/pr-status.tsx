import * as React from "react"

import { PrStatus, type PrStatusCheck, type PrStatusCheckState } from "@kumi/ui/pr-status"

const INITIAL: PrStatusCheck[] = [
  { id: "ci", name: "CI / vitest", state: "pass", duration: "2m 14s" },
  { id: "lint", name: "Lint (oxlint)", state: "fail", duration: "38s", detail: "2 errors in patch-view.tsx" },
  { id: "types", name: "Typecheck", state: "running", duration: "…" },
  { id: "e2e", name: "E2E smoke", state: "pending" },
]

const CYCLE: PrStatusCheckState[] = ["running", "pass", "fail"]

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

export default function PrStatusDemo() {
  const [phase, setPhase] = React.useState(0)
  const [note, setNote] = React.useState("Checks for #248")

  const tick = React.useCallback(() => setPhase((current) => (current + 1) % CYCLE.length), [])
  const { loopProps } = useLivingLoop(tick)

  const checks: PrStatusCheck[] = INITIAL.map((check) =>
    check.id === "types"
      ? { ...check, state: CYCLE[phase], detail: CYCLE[phase] === "fail" ? "1 type error" : undefined }
      : check,
  )

  function rerun() {
    setNote("Re-running failed and pending checks")
    setPhase(0)
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3" {...loopProps}>
      <PrStatus checks={checks} onRerun={rerun} />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {note}
      </p>
    </div>
  )
}
