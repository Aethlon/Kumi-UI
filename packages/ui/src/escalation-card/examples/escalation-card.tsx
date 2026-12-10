import * as React from "react"

import { EscalationCard } from "@kumi/ui/escalation-card"
import type { EscalationSeverity } from "@kumi/ui/escalation-card"

const SEVERITIES: EscalationSeverity[] = ["high", "critical", "medium", "low"]
const LOOP_MS = 2800

/* Calm autoplay: cycles state every ~2.8s, pauses on hover/focus, hands over
   permanently on interaction, and never runs under reduced motion. */
function useLivingLoop(tick: () => void) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  React.useEffect(() => {
    tickRef.current = tick
  })
  React.useEffect(() => {
    if (paused || handedOver) return
    const media =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null
    if (media?.matches) return
    const timer = window.setInterval(() => tickRef.current(), LOOP_MS)
    return () => window.clearInterval(timer)
  }, [paused, handedOver])
  return {
    handOver: () => setHandedOver(true),
    loopProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export default function EscalationCardDemo() {
  const [log, setLog] = React.useState("Escalation is unacknowledged.")
  const [severity, setSeverity] = React.useState<EscalationSeverity>("high")
  const { handOver, loopProps } = useLivingLoop(() => {
    setSeverity((current) => SEVERITIES[(SEVERITIES.indexOf(current) + 1) % SEVERITIES.length] ?? "high")
  })

  return (
    <div
      className="flex w-full max-w-lg flex-col gap-3"
      {...loopProps}
      onClickCapture={handOver}
    >
      <EscalationCard
        title="Run stalled on production restart"
        detail="RELAY-0420 has waited 18 minutes for a restart confirmation. Sessions are queuing behind it."
        severity={severity}
        runId="RUN-1842"
        agent="Atlas"
        escalatedAt="09:40"
        assignee="Maya Chen"
        reason="No response to the confirmation gate"
        onAcknowledge={() => setLog("Acknowledged by Maya Chen — working the stall.")}
        onEscalate={() => setLog("Escalated further — duty lead paged.")}
        onUndo={() => setLog("Escalation is unacknowledged.")}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
