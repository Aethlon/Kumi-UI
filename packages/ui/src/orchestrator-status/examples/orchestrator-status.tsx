import * as React from "react"

import { Button } from "@kumi/ui/button"
import { OrchestratorStatus, type OrchestratorStatusValue } from "@kumi/ui/orchestrator-status"

interface RunState {
  status: OrchestratorStatusValue
  active: number
  completed: number
  queued: number
}

const INITIAL: RunState = { status: "running", active: 2, completed: 3, queued: 2 }

export function OrchestratorStatusExample() {
  const [run, setRun] = React.useState(INITIAL)

  const advance = () =>
    setRun((prev) => {
      if (prev.queued > 0) {
        return { ...prev, status: "running", active: prev.active + 1, queued: prev.queued - 1 }
      }
      if (prev.active > 0) {
        return { ...prev, status: "running", active: prev.active - 1, completed: prev.completed + 1 }
      }
      return { ...prev, status: "done" }
    })

  return (
    <div className="flex w-full max-w-xl flex-col gap-2">
      <OrchestratorStatus
        name="Orchestrator"
        role="DELEGATION COORDINATOR"
        status={run.status}
        activeDelegations={run.active}
        completedDelegations={run.completed}
        queuedDelegations={run.queued}
        meta="RUN R-1042 · UPDATED 08:42"
      />
      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" onClick={advance} disabled={run.status === "done"}>
          Advance run
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setRun(INITIAL)}
        >
          Reset run
        </Button>
      </div>
    </div>
  )
}
