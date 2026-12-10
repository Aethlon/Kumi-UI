import * as React from "react"

import { Button } from "@kumi/ui/button"
import { PlannerCard, type PlannerCardStep } from "@kumi/ui/planner-card"

const INITIAL: PlannerCardStep[] = [
  { id: "s1", title: "Inspect the diff", status: "done" },
  { id: "s2", title: "Patch rounding", status: "running" },
  { id: "s3", title: "Run the suite", status: "pending" },
  { id: "s4", title: "Draft the note", status: "pending" },
]

export function PlannerCardExample() {
  const [steps, setSteps] = React.useState(INITIAL)

  const advance = () =>
    setSteps((prev) => {
      const runningIndex = prev.findIndex((s) => s.status === "running")
      const next = prev.map((s, i) => {
        if (i === runningIndex) return { ...s, status: "done" as const }
        return s
      })
      const pendingIndex = next.findIndex((s, i) => i > runningIndex && s.status === "pending")
      if (pendingIndex >= 0) {
        next[pendingIndex] = { ...next[pendingIndex], status: "running" as const }
      }
      return next
    })

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <PlannerCard title="Release plan" steps={steps} onAdvanceStep={advance} />
      <div className="flex gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => setSteps(INITIAL)}>
          Reset plan
        </Button>
      </div>
    </div>
  )
}
