import { ExecutionSummary } from "@/components/ui/execution-summary"

export default function ExecutionSummaryDemo() {
  return (
    <ExecutionSummary
      summary="Settings panels consolidated into one shell. Type checking and lint pass."
      metrics={[
        { label: "Duration", value: "2.4S" },
        { label: "Tokens", value: "68.4K" },
        { label: "Files", value: "14" },
      ]}
    />
  )
}
