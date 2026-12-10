import * as React from "react"

import { ApprovalCard, type Risk } from "@kumi/ui/approval-card"
import { useDemoValues } from "@kumi/ui/playground"

const RISKS: Risk[] = ["low", "medium", "high"]
const INTERVAL = 2600

type ApprovalCardValues = { risk: Risk }

/* Living example: the risk level cycles through the card. Hover/focus pauses,
   deciding or adjusting the demo hands over for good, reduced motion stays on
   the configured frame. */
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

  return { phase, held, rootProps }
}

export default function ApprovalCardDemo() {
  const v = useDemoValues<ApprovalCardValues>("approval-card")
  const { phase, rootProps } = useLivingCycle(RISKS.length)
  const [decision, setDecision] = React.useState("Awaiting decision")
  const origin = Math.max(0, RISKS.indexOf(v.risk))
  const risk = RISKS[(origin + phase) % RISKS.length]

  return (
    <div className="flex w-full max-w-md flex-col gap-3" {...rootProps}>
      <ApprovalCard
        title="Deploy to production?"
        description="RELAY-0420 will restart with the new configuration."
        command="kumi deploy --relay RELAY-0420 --env production"
        risk={risk}
        onApprove={() => setDecision("Approved - deploy queued")}
        onDeny={() => setDecision("Denied - relay untouched")}
        onUndo={() => setDecision("Awaiting decision")}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        {decision} - risk {risk}
      </p>
    </div>
  )
}
