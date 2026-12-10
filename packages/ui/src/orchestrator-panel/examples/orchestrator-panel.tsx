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
const LOOP_MS = 2700

function nextStatus(status: OrchestratorDelegation["status"]): OrchestratorDelegation["status"] {
  const index = SEQUENCE.indexOf(status)
  return SEQUENCE[(index + 1) % SEQUENCE.length] ?? "idle"
}

/* Living demo loop: advances one delegation every 2.7s, round-robin. Hover or
   focus pauses it, any manual advance hands over, reduced motion never starts. */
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

export function OrchestratorPanelExample() {
  const [delegations, setDelegations] = React.useState(INITIAL)
  const [phase, setPhase] = React.useState(0)

  const advance = (id: string) =>
    setDelegations((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: nextStatus(d.status) } : d)),
    )

  const { handOver, pauseProps } = useLivingLoop(() => {
    const target = INITIAL[phase % INITIAL.length]
    if (target) advance(target.id)
    setPhase((value) => value + 1)
  })

  return (
    <div className="flex w-full max-w-xl flex-col gap-2" {...pauseProps}>
      <OrchestratorPanel
        title="Orchestrator"
        subtitle="Delegations for the morning release — advance a row to move it along"
        delegations={delegations}
        onAdvanceDelegation={(id) => {
          handOver()
          advance(id)
        }}
      />
      <div className="flex gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => {
            handOver()
            setDelegations(INITIAL)
          }}
        >
          Reset delegations
        </Button>
      </div>
    </div>
  )
}

export default OrchestratorPanelExample
