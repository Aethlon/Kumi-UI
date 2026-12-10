import * as React from "react"

import { ParentRunLink } from "@kumi/ui/parent-run-link"

const STATUSES = ["running", "waiting", "done"] as const
const LOOP_MS = 2500

/* Living demo loop: rotates the parent status every 2.5s so the pill retones.
   Hover/focus pauses it, opening the run hands over, reduced motion never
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

export default function ParentRunLinkExample() {
  const [visits, setVisits] = React.useState(0)
  const [statusIndex, setStatusIndex] = React.useState(0)
  const { handOver, pauseProps } = useLivingLoop(() =>
    setStatusIndex((value) => (value + 1) % STATUSES.length),
  )

  return (
    <div className="flex w-full max-w-md flex-col gap-3" {...pauseProps}>
      <ParentRunLink
        parentName="Orchestrator"
        parentRunId="A100"
        parentStatus={STATUSES[statusIndex]}
        task="Ship the settings consolidation"
        elapsed="08:42"
        onOpen={() => {
          handOver()
          setVisits((value) => value + 1)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        NAVIGATED TO RUN #A100 × {visits}
      </p>
    </div>
  )
}
