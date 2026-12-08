import { CostWaterfall } from "@/components/ui/cost-waterfall"

export default function CostWaterfallDemo() {
  return (
    <CostWaterfall
      steps={[
        { label: "Planner", cost: 0.42, tokens: 18400 },
        { label: "Retrieval", cost: 0.18, tokens: 64200 },
        { label: "Tool calls", cost: 0.96, tokens: 38100 },
        { label: "Synthesis", cost: 1.24, tokens: 52900 },
        { label: "Guardrails", cost: 0.07, tokens: 8400 },
      ]}
    />
  )
}
