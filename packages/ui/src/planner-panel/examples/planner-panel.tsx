import * as React from "react"

import { Button } from "@kumi/ui/button"
import { PlannerPanel, type PlannerPanelStep } from "@kumi/ui/planner-panel"

const INITIAL: PlannerPanelStep[] = [
  { id: "s1", title: "Inspect the git diff", status: "done", owner: "Scout", meta: "0.9S" },
  { id: "s2", title: "Patch currency rounding", status: "running", owner: "Builder", meta: "2.4S" },
  { id: "s3", title: "Confirm totals with finance", status: "blocked", owner: "Checker", meta: "WAITING" },
  { id: "s4", title: "Draft the release note", status: "pending", owner: "Scribe" },
]

const SEQUENCE: PlannerPanelStep["status"][] = ["pending", "running", "blocked", "done", "failed"]

function nextStatus(status: PlannerPanelStep["status"]): PlannerPanelStep["status"] {
  const index = SEQUENCE.indexOf(status)
  return SEQUENCE[(index + 1) % SEQUENCE.length] ?? "pending"
}

export function PlannerPanelExample() {
  const [steps, setSteps] = React.useState(INITIAL)

  const advance = (id: string) =>
    setSteps((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: nextStatus(s.status) } : s)),
    )

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <PlannerPanel
        title="Release plan"
        subtitle="Advance a step to cycle pending, running, blocked, done, failed"
        steps={steps}
        onAdvanceStep={advance}
      />
      <div className="flex gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => setSteps(INITIAL)}>
          Reset plan
        </Button>
      </div>
    </div>
  )
}
