import { AwaySummary } from "@kumi/ui/away-summary"

export default function AwaySummaryDemo() {
  return (
    <AwaySummary
      durationAway="1h 42m"
      items={[
        { id: "a1", category: "needs", title: "Approve canary rollback on eu-west", actionLabel: "Review" },
        { id: "a2", category: "failed", title: "Worker-4 trace upload timed out", actionLabel: "Retry" },
        { id: "a3", category: "done", title: "Merged PR #412 backoff fix", actionLabel: "View diff" },
      ]}
    />
  )
}
