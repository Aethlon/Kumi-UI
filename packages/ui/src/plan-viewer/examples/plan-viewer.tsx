import * as React from "react"

import { PlanViewer, type PlanStep } from "@kumi/ui/plan-viewer"

const PHASES: PlanStep[][] = [
  [
    { title: "Audit current billing routes", detail: "14 routes", state: "done" },
    { title: "Draft the merged layout", detail: "~10 min", state: "done" },
    { title: "Implement the combined panel", state: "running" },
    { title: "Redirect legacy billing URLs", detail: "6 redirects", state: "pending" },
    { title: "Verify invoices and exports", state: "pending" },
  ],
  [
    { title: "Audit current billing routes", detail: "14 routes", state: "done" },
    { title: "Draft the merged layout", detail: "~10 min", state: "done" },
    { title: "Implement the combined panel", detail: "18 files", state: "done" },
    { title: "Redirect legacy billing URLs", detail: "6 redirects", state: "running" },
    { title: "Verify invoices and exports", state: "pending" },
  ],
  [
    { title: "Audit current billing routes", detail: "14 routes", state: "done" },
    { title: "Draft the merged layout", detail: "~10 min", state: "done" },
    { title: "Implement the combined panel", detail: "18 files", state: "done" },
    { title: "Redirect legacy billing URLs", detail: "6 redirects", state: "done" },
    { title: "Verify invoices and exports", detail: "running", state: "running" },
  ],
  [
    { title: "Audit current billing routes", detail: "14 routes", state: "done" },
    { title: "Draft the merged layout", detail: "~10 min", state: "done" },
    { title: "Implement the combined panel", detail: "18 files", state: "done" },
    { title: "Redirect legacy billing URLs", detail: "6 redirects", state: "done" },
    { title: "Verify invoices and exports", detail: "12 exports", state: "done" },
  ],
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

export default function PlanViewerDemo() {
  const [phase, setPhase] = React.useState(0)
  const [approvals, setApprovals] = React.useState(0)
  const tick = React.useCallback(
    () => setPhase((current) => (current + 1) % PHASES.length),
    [],
  )
  const { loopProps } = useLivingLoop(tick)

  return (
    <div className="flex w-full max-w-lg flex-col gap-2" {...loopProps}>
      <PlanViewer
        title="Consolidate billing settings"
        goal="Merge the subscription and invoicing panels into one settings surface, keeping every existing route and deep link working."
        steps={PHASES[phase]}
        onApprove={() => setApprovals((count) => count + 1)}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        {approvals === 0 ? "NO SIGN-OFF YET" : `APPROVALS / ${approvals}`}
      </p>
    </div>
  )
}
