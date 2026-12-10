import * as React from "react"

import { CheckpointList } from "@kumi/ui/checkpoint-list"
import type { CheckpointListItem } from "@kumi/ui/checkpoint-list"

const CHECKPOINTS: CheckpointListItem[] = [
  { id: "cp1", label: "Plan approved", time: "00:01:12", step: 1, kind: "milestone", note: "Scope locked to settings consolidation." },
  { id: "cp2", label: "Files mapped", time: "00:03:40", step: 4, note: "14 files touched across 3 packages." },
  { id: "cp3", label: "First patch applied", time: "00:06:05", step: 7, kind: "auto", note: "Tests passing except theme snapshots." },
  { id: "cp4", label: "Review requested", time: "00:09:31", step: 9, kind: "manual", note: "Branched for a UI pass on the new cards." },
]

const LOOP_MS = 2600

/* Living demo loop: walks the selection down the checkpoint timeline every
   2.6s. Hover/focus pauses it, any click hands over for good, and reduced
   motion never starts it. */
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

export default function CheckpointListDemo() {
  const [log, setLog] = React.useState("Latest checkpoint selected.")
  const [selectedId, setSelectedId] = React.useState<string>(CHECKPOINTS[CHECKPOINTS.length - 1]!.id)
  const { handOver, pauseProps } = useLivingLoop(() => {
    setSelectedId((prev) => {
      const current = CHECKPOINTS.findIndex((cp) => cp.id === prev)
      return CHECKPOINTS[(current + 1) % CHECKPOINTS.length]!.id
    })
  })

  return (
    <div className="flex w-full max-w-lg flex-col gap-3" onClickCapture={handOver} {...pauseProps}>
      <CheckpointList
        checkpoints={CHECKPOINTS}
        selectedId={selectedId}
        onSelect={(id) => {
          setSelectedId(id)
          setLog(`Selected ${id}.`)
        }}
        onRestore={(id) => setLog(`Restoring run to ${id}…`)}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
