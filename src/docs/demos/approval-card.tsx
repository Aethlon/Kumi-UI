import { ApprovalCard } from "@/components/ui/approval-card"

export default function ApprovalCardDemo() {
  return (
    <ApprovalCard
      title="Deploy to production?"
      description="RELAY-0420 will restart with the new configuration."
      command="kumi deploy --relay RELAY-0420 --env production"
      risk="high"
    />
  )
}
