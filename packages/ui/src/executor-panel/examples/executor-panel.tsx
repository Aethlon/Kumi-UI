import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ExecutorPanel, type ExecutorRun } from "@kumi/ui/executor-panel"

const INITIAL: ExecutorRun[] = [
  { id: "e1", tool: "git.diff", summary: "Inspect the working tree diff", status: "done", duration: "0.4s" },
  { id: "e2", tool: "vitest.run", summary: "Run the pricing suite", status: "failed", duration: "2.4s", exitCode: 1 },
  { id: "e3", tool: "tsc", summary: "Typecheck the ui package", status: "running", duration: "1.8s" },
  { id: "e4", tool: "notes.write", summary: "Draft the release verification note", status: "pending" },
]

const SEQUENCE: ExecutorRun["status"][] = ["pending", "running", "failed", "done"]

function nextStatus(status: ExecutorRun["status"]): ExecutorRun["status"] {
  const index = SEQUENCE.indexOf(status)
  return SEQUENCE[(index + 1) % SEQUENCE.length] ?? "pending"
}

export function ExecutorPanelExample() {
  const [runs, setRuns] = React.useState(INITIAL)

  const advance = (id: string) =>
    setRuns((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: nextStatus(r.status) } : r)),
    )

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <ExecutorPanel
        title="Tool executions"
        subtitle="Advance a run to cycle queued, running, failed, succeeded"
        runs={runs}
        onAdvanceRun={advance}
      />
      <div className="flex gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => setRuns(INITIAL)}>
          Reset executions
        </Button>
      </div>
    </div>
  )
}
