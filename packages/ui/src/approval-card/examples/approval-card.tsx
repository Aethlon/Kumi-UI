import { ApprovalCard } from "@kumi/ui/approval-card"
import { useDemoValues } from "@kumi/ui/playground"

type ApprovalCardValues = { risk: "low" | "medium" | "high" }

export default function ApprovalCardDemo() {
  const v = useDemoValues<ApprovalCardValues>("approval-card")

  return (
    <ApprovalCard
      title="Deploy to production?"
      description="RELAY-0420 will restart with the new configuration."
      command="kumi deploy --relay RELAY-0420 --env production"
      risk={v.risk}
    />
  )
}
