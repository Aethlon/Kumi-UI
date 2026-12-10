import * as React from "react"

import { Button } from "@kumi/ui/button"
import { PerfBudget, type PerfBudgetItem } from "@kumi/ui/perf-budget"

const INITIAL: PerfBudgetItem[] = [
  { id: "js", label: "JavaScript", current: 182, budget: 200, unit: "KB" },
  { id: "css", label: "CSS", current: 34, budget: 50, unit: "KB" },
  { id: "img", label: "Images", current: 96, budget: 150, unit: "KB" },
]

export default function PerfBudgetExample() {
  const [budgets, setBudgets] = React.useState<PerfBudgetItem[]>(INITIAL)

  const growJs = (delta: number) => {
    setBudgets((prev) =>
      prev.map((item, index) =>
        index === 0 ? { ...item, current: Math.max(0, item.current + delta) } : item,
      ),
    )
  }

  return (
    <div className="flex w-full max-w-md flex-col items-start gap-3">
      <PerfBudget budgets={budgets} />
      <div className="flex gap-2">
        <Button type="button" size="sm" variant="outline" onClick={() => growJs(24)}>
          Add 24 KB JavaScript
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => growJs(-24)}>
          Trim 24 KB
        </Button>
      </div>
    </div>
  )
}
