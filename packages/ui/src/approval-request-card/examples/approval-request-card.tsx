import * as React from "react"

import { ApprovalRequestCard } from "@kumi/ui/approval-request-card"

const RISKS = ["low", "medium", "high"] as const
const INTERVAL = 2600

/* Living example: the risk level cycles on the request. Hover/focus pauses,
   deciding hands over for good, reduced motion pins the first frame. */
function useLivingCycle(length: number, interval = INTERVAL) {
  const [phase, setPhase] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || held || reduced) return undefined
    const id = window.setInterval(() => setPhase((value) => (value + 1) % length), interval)
    return () => window.clearInterval(id)
  }, [paused, held, reduced, length, interval])

  const rootProps: React.HTMLAttributes<HTMLDivElement> & Record<`data-${string}`, string | number> = {
    "data-living-example": "",
    "data-phase": phase,
    "data-loop": held ? "held" : reduced ? "reduced" : paused ? "paused" : "playing",
    onPointerEnter: () => setPaused(true),
    onPointerLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: (event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDown: () => setHeld(true),
    onKeyDown: (event) => {
      if (["Enter", " ", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) {
        setHeld(true)
      }
    },
  }

  return { phase, rootProps }
}

export default function ApprovalRequestCardDemo() {
  const { phase, rootProps } = useLivingCycle(RISKS.length)
  const [log, setLog] = React.useState("Awaiting Maya Chen's decision.")
  const risk = RISKS[phase]

  return (
    <div className="flex w-full max-w-lg flex-col gap-3" {...rootProps}>
      <ApprovalRequestCard
        title="Deploy to production?"
        description="RELAY-0420 will restart with the new configuration."
        command="kumi deploy --relay RELAY-0420 --env production"
        risk={risk}
        requester="Maya Chen"
        requesterRole="On-call reviewer"
        requestedAt="09:31"
        agent="Atlas"
        expiresLabel="Expires 09:46"
        onApprove={() => setLog("Approved by Maya Chen - deploy queued.")}
        onDeny={() => setLog("Denied by Maya Chen - relay untouched.")}
        onUndo={() => setLog("Decision undone - awaiting Maya Chen.")}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log} - risk {risk}
      </p>
    </div>
  )
}
