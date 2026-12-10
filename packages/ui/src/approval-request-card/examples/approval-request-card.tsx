import * as React from "react"

import { ApprovalRequestCard } from "@kumi/ui/approval-request-card"

export default function ApprovalRequestCardDemo() {
  const [log, setLog] = React.useState("Awaiting Maya Chen's decision.")
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <ApprovalRequestCard
        title="Deploy to production?"
        description="RELAY-0420 will restart with the new configuration."
        command="kumi deploy --relay RELAY-0420 --env production"
        risk="high"
        requester="Maya Chen"
        requesterRole="On-call reviewer"
        requestedAt="09:31"
        agent="Atlas"
        expiresLabel="Expires 09:46"
        onApprove={() => setLog("Approved by Maya Chen — deploy queued.")}
        onDeny={() => setLog("Denied by Maya Chen — relay untouched.")}
        onUndo={() => setLog("Decision undone — awaiting Maya Chen.")}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
