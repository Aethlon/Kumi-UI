import { PlanVsActual } from "@kumi/ui/plan-vs-actual"

export default function PlanVsActualDemo() {
  return (
    <PlanVsActual
      steps={[
        { id: "1", label: "Index AST & routes", plannedSeconds: 6, actualSeconds: 5 },
        { id: "2", label: "Refactor token layer", plannedSeconds: 12, actualSeconds: 18 },
        { id: "3", label: "Run typecheck & tests", plannedSeconds: 15, actualSeconds: 14 },
        { id: "4", label: "Build production bundle", plannedSeconds: 8, actualSeconds: 11 },
      ]}
    />
  )
}
