import { EvalDashboard } from "@/components/ui/eval-dashboard"

export default function EvalDashboardDemo() {
  return (
    <EvalDashboard
      metrics={[
        { label: "Faithfulness", score: 0.92 },
        { label: "Answer relevance", score: 0.88 },
        { label: "Tool accuracy", score: 0.79 },
        { label: "Safety", score: 0.97 },
      ]}
    />
  )
}
