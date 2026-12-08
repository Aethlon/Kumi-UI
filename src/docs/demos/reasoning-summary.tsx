import { ReasoningSummary } from "@/components/ui/reasoning-summary"

export default function ReasoningSummaryDemo() {
  return (
    <ReasoningSummary
      defaultOpen
      totalDuration="3.2s"
      steps={[
        { label: "Analyzed the workspace", duration: "0.8s" },
        { label: "Identified affected files", duration: "1.1s" },
        { label: "Planned the consolidation", duration: "1.3s" },
      ]}
    />
  )
}
