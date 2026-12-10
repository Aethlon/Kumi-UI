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
const LOOP_MS = 2600

function nextStatus(status: ExecutorRun["status"]): ExecutorRun["status"] {
  const index = SEQUENCE.indexOf(status)
  return SEQUENCE[(index + 1) % SEQUENCE.length] ?? "pending"
}

/* Calm autoplay: cycles state every ~2.6s, pauses on hover/focus, hands over
   permanently on interaction, and never runs under reduced motion. */
function useLivingLoop(tick: () => void) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  React.useEffect(() => {
    tickRef.current = tick
  })
  React.useEffect(() => {
    if (paused || handedOver) return
    const media =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null
    if (media?.matches) return
    const timer = window.setInterval(() => tickRef.current(), LOOP_MS)
    return () => window.clearInterval(timer)
  }, [paused, handedOver])
  return {
    handOver: () => setHandedOver(true),
    loopProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export function ExecutorPanelExample() {
  const [runs, setRuns] = React.useState(INITIAL)
  const cursor = React.useRef(0)
  const { handOver, loopProps } = useLivingLoop(() => {
    const index = cursor.current
    setRuns((prev) => prev.map((run, at) => (at === index ? { ...run, status: nextStatus(run.status) } : run)))
    cursor.current = (cursor.current + 1) % INITIAL.length
  })

  const advance = (id: string) =>
    setRuns((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: nextStatus(r.status) } : r)),
    )

  return (
    <div
      className="flex w-full max-w-xl flex-col gap-2"
      {...loopProps}
      onClickCapture={handOver}
    >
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

export default ExecutorPanelExample
