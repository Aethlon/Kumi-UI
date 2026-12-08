import { ApprovalQueue } from "@/components/ui/approval-queue"

export default function ApprovalQueueDemo() {
  return (
    <ApprovalQueue
      items={[
        { id: "1", title: "Edit src/settings.tsx", detail: "24 lines changed", risk: "medium" },
        { id: "2", title: "Deploy RELAY-0420", detail: "Production restart", risk: "high" },
        { id: "3", title: "Purge old telemetry", detail: "Older than 90 days", risk: "low" },
      ]}
    />
  )
}
