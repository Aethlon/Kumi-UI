import { CostTracker } from "@/components/ui/cost-tracker"

export default function CostTrackerDemo() {
  return <CostTracker totalCost={18.42} tokens={684000} runs={128} budget={25} />
}
