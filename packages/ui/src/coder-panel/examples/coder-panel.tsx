import * as React from "react"

import { Button } from "@kumi/ui/button"
import { CoderPanel, type CoderFileEdit } from "@kumi/ui/coder-panel"

const INITIAL: CoderFileEdit[] = [
  { id: "f1", path: "src/pricing/round.ts", additions: 12, deletions: 3, status: "running", summary: "Half-up rounding at line-total step" },
  { id: "f2", path: "src/pricing/totals.ts", additions: 4, deletions: 4, status: "pending", summary: "Thread the rounding mode through totals" },
  { id: "f3", path: "src/pricing/format.ts", additions: 8, deletions: 1, status: "done", summary: "Format cents without float drift" },
  { id: "f4", path: "src/billing/invoice.ts", additions: 2, deletions: 6, status: "pending", summary: "Drop the legacy banker path" },
]

const SEQUENCE: CoderFileEdit["status"][] = ["pending", "running", "failed", "done"]

function nextStatus(status: CoderFileEdit["status"]): CoderFileEdit["status"] {
  const index = SEQUENCE.indexOf(status)
  return SEQUENCE[(index + 1) % SEQUENCE.length] ?? "pending"
}

export function CoderPanelExample() {
  const [files, setFiles] = React.useState(INITIAL)

  const advance = (id: string) =>
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, status: nextStatus(f.status) } : f)),
    )

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <CoderPanel
        title="Code changes"
        subtitle="Advance a file to cycle pending, editing, failed, applied"
        files={files}
        onAdvanceFile={advance}
      />
      <div className="flex gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={() => setFiles(INITIAL)}>
          Reset edits
        </Button>
      </div>
    </div>
  )
}
