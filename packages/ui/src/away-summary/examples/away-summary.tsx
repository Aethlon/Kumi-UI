import * as React from "react"

import { AwaySummary, type AwaySummaryItem } from "@kumi/ui/away-summary"

const BASE: AwaySummaryItem[] = [
  { id: "a1", category: "needs", title: "Approve canary rollback on eu-west", actionLabel: "Review" },
  { id: "a2", category: "failed", title: "Worker-4 trace upload timed out", actionLabel: "Retry" },
  { id: "a3", category: "done", title: "Merged PR #412 backoff fix", actionLabel: "View diff" },
]

const ARRIVING: AwaySummaryItem[] = [
  { id: "a4", category: "needs", title: "Confirm pricing page rollout", actionLabel: "Review" },
  { id: "a5", category: "done", title: "Archived run #A013F traces" },
]

const PHASES: AwaySummaryItem[][] = [
  BASE,
  [...BASE, ARRIVING[0]],
  [...BASE, ARRIVING[0], ARRIVING[1]],
]
const INTERVAL = 2800

/* Living example: new updates arrive while you were away. Hover/focus pauses,
   acting on a row hands over for good, reduced motion pins the first frame. */
function useLivingCycle(length: number, interval = INTERVAL) {
  const [phase, setPhase] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || held || reduced) return undefined
    const id = window.setInterval(() => setPhase((value) => (value + 1) % length), interval)
    return () => window.clearInterval(id)
  }, [paused, held, reduced, length, interval])

  const rootProps: React.HTMLAttributes<HTMLDivElement> & Record<`data-${string}`, string | number> = {
    "data-living-example": "",
    "data-phase": phase,
    "data-loop": held ? "held" : reduced ? "reduced" : paused ? "paused" : "playing",
    onPointerEnter: () => setPaused(true),
    onPointerLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: (event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDown: () => setHeld(true),
    onKeyDown: (event) => {
      if (["Enter", " ", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) {
        setHeld(true)
      }
    },
  }

  return { phase, rootProps }
}

export default function AwaySummaryDemo() {
  const { phase, rootProps } = useLivingCycle(PHASES.length)
  const [log, setLog] = React.useState("Welcome back.")

  return (
    <div className="w-full" {...rootProps}>
      <AwaySummary
        durationAway="1h 42m"
        items={PHASES[phase]}
        onAction={(id) => setLog(`Handled ${id} - the loop handed over.`)}
      />
      <p aria-live="polite" className="mt-2 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
