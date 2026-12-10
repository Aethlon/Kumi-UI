import * as React from "react"

import { CheckpointDetail } from "@kumi/ui/checkpoint-detail"

const CHECKPOINTS = [
  { id: "cp_42", label: "First patch applied", time: "00:06:05", step: 7, branch: "main", author: "Atlas", authorRole: "Lead agent", note: "Tests passing except theme snapshots.", filesChanged: 14, tokens: "48.2k" },
  { id: "cp_44", label: "Review requested", time: "00:09:31", step: 9, branch: "beta-try", author: "Bea", authorRole: "UI agent", note: "Branched for a UI pass on the new cards.", filesChanged: 6, tokens: "61.7k" },
]

const LOOP_MS = 2800

/* Living demo loop: alternates the inspected checkpoint every 2.8s.
   Hover/focus pauses it, any click hands over for good, and reduced motion
   never starts it. */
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

export default function CheckpointDetailDemo() {
  const [index, setIndex] = React.useState(0)
  const [log, setLog] = React.useState("Inspecting cp_42.")
  const { handOver, pauseProps } = useLivingLoop(() => {
    const next = (index + 1) % CHECKPOINTS.length
    setIndex(next)
    setLog(`Inspecting ${CHECKPOINTS[next]?.id}.`)
  })

  return (
    <div className="flex w-full max-w-lg flex-col gap-3" onClickCapture={handOver} {...pauseProps}>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose a checkpoint">
        {CHECKPOINTS.map((cp, i) => (
          <button
            key={cp.id}
            type="button"
            aria-pressed={i === index}
            onClick={() => { setIndex(i); setLog(`Inspecting ${cp.id}.`) }}
            className="min-h-11 rounded-lg border border-border/35 bg-muted/40 px-3 font-dotmatrix text-xs text-foreground outline-none transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] sm:min-h-8"
          >
            {cp.id}
          </button>
        ))}
      </div>
      <CheckpointDetail checkpoint={CHECKPOINTS[index]} onRestore={(id) => setLog(`Restoring ${id}…`)} />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
