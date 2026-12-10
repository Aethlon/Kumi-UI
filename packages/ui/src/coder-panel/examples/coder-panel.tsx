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
const LOOP_MS = 2400

function nextStatus(status: CoderFileEdit["status"]): CoderFileEdit["status"] {
  const index = SEQUENCE.indexOf(status)
  return SEQUENCE[(index + 1) % SEQUENCE.length] ?? "pending"
}

/* Living demo loop: advances one file per 2.4s. Hover/focus pauses it, any
   button press hands over for good, and reduced motion never starts it. */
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

export function CoderPanelExample() {
  const [files, setFiles] = React.useState(INITIAL)
  const [cursor, setCursor] = React.useState(0)
  const { handOver, pauseProps } = useLivingLoop(() => {
    const index = cursor % files.length
    setFiles((prev) =>
      prev.map((file, position) =>
        position === index ? { ...file, status: nextStatus(file.status) } : file,
      ),
    )
    setCursor((value) => value + 1)
  })

  const advance = (id: string) => {
    handOver()
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, status: nextStatus(f.status) } : f)),
    )
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-2" {...pauseProps}>
      <CoderPanel
        title="Code changes"
        subtitle="Advance a file to cycle pending, editing, failed, applied"
        files={files}
        onAdvanceFile={advance}
      />
      <div className="flex gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className="min-h-11 sm:min-h-7"
          onClick={() => {
            handOver()
            setFiles(INITIAL)
          }}
        >
          Reset edits
        </Button>
      </div>
    </div>
  )
}

export default CoderPanelExample
