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
const LOOP_MS = 2600

function advanceRun(prev: RunState): RunState {
  if (prev.queued > 0) {
    return { ...prev, status: "running", active: prev.active + 1, queued: prev.queued - 1 }
  }
  if (prev.active > 0) {
    return { ...prev, status: "running", active: prev.active - 1, completed: prev.completed + 1 }
  }
  return { ...prev, status: "done" }
}

/* Living demo loop: advances the run every 2.6s and restarts once drained.
   Hover/focus pauses it, any manual advance hands over, reduced motion never
   starts it. */
function useLivingLoop(tick: () => void, intervalMs = LOOP_MS) {
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (engaged || paused || reduced) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, reduced, intervalMs])

  return {
    handOver: () => setEngaged(true),
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export function OrchestratorStatusExample() {
  const [run, setRun] = React.useState(INITIAL)
  const { handOver, pauseProps } = useLivingLoop(() =>
    setRun((prev) => (prev.status === "done" ? INITIAL : advanceRun(prev))),
  )

  return (
    <div className="flex w-full max-w-xl flex-col gap-2" {...pauseProps}>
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
        <Button
          type="button"
          size="sm"
          onClick={() => {
            handOver()
            setRun(advanceRun)
          }}
          disabled={run.status === "done"}
        >
          Advance run
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => {
            handOver()
            setRun(INITIAL)
          }}
        >
          Reset run
        </Button>
      </div>
    </div>
  )
}

export default OrchestratorStatusExample
