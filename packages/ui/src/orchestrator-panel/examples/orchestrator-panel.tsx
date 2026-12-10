import * as React from "react"

import { Button } from "@kumi/ui/button"
import { OrchestratorPanel, type OrchestratorDelegation } from "@kumi/ui/orchestrator-panel"

const INITIAL: OrchestratorDelegation[] = [
  { id: "d1", title: "Audit the pricing diff", assignee: "Scout", status: "done", dispatchedAt: "DSP-1040 · 08:02" },
  { id: "d2", title: "Patch currency rounding", assignee: "Builder", status: "running", dispatchedAt: "DSP-1041 · 08:12" },
  { id: "d3", title: "Review the patch", assignee: "Checker", status: "waiting", dispatchedAt: "DSP-1042 · 08:20" },
  { id: "d4", title: "Draft the release note", assignee: "Scribe", status: "idle", dispatchedAt: "DSP-1043 · QUEUED" },
]

const SEQUENCE: OrchestratorDelegation["status"][] = ["idle", "running", "waiting", "done"]

function nextStatus(status: OrchestratorDelegation["status"]): OrchestratorDelegation["status"] {
  const index = SEQUENCE.indexOf(status)
  return SEQUENCE[(index + 1) % SEQUENCE.length] ?? "idle"
}

export function OrchestratorPanelExample() {
  const [delegations, setDelegations] = React.useState(INITIAL)

  const advance = (id: string) =>
    setDelegations((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: nextStatus(d.status) } : d)),
    )

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <OrchestratorPanel
        title="Orchestrator"
        subtitle="Delegations for the morning release — advance a row to move it along"
        delegations={delegations}
        onAdvanceDelegation={advance}
      />
      <div className="flex gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setDelegations(INITIAL)}
        >
          Reset delegations
        </Button>
      </div>
    </div>
  )
}
