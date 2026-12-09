import * as React from "react"

import { ApprovalCard } from "@kumi/ui/approval-card"
import { useDemoValues } from "@kumi/ui/playground"

type ApprovalCardValues = { risk: "low" | "medium" | "high" }

/* Risk stays a live control; the decision log mirrors what the card reports
   so approve, deny and undo are all visible without opening devtools. */
export default function ApprovalCardDemo() {
  const v = useDemoValues<ApprovalCardValues>("approval-card")
  const [decision, setDecision] = React.useState("Awaiting decision")

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ApprovalCard
        title="Deploy to production?"
        description="RELAY-0420 will restart with the new configuration."
        command="kumi deploy --relay RELAY-0420 --env production"
        risk={v.risk}
        onApprove={() => setDecision("Approved · deploy queued")}
        onDeny={() => setDecision("Denied · relay untouched")}
        onUndo={() => setDecision("Awaiting decision")}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        {decision}
      </p>
    </div>
  )
}
