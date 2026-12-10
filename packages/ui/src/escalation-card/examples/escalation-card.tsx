import * as React from "react"

import { EscalationCard } from "@kumi/ui/escalation-card"

export default function EscalationCardDemo() {
  const [log, setLog] = React.useState("Escalation is unacknowledged.")
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <EscalationCard
        title="Run stalled on production restart"
        detail="RELAY-0420 has waited 18 minutes for a restart confirmation. Sessions are queuing behind it."
        severity="high"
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
