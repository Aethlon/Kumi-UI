import * as React from "react"

import { TraceWaterfall } from "@kumi/ui/trace-waterfall"
import type { TraceSpan } from "@kumi/ui/trace-waterfall"

const RETRIEVE: TraceSpan = { label: "Retrieve context", start: 0, duration: 28, cost: "0.4S" }
const PLANNER: TraceSpan = { label: "Planner", start: 18, duration: 34, depth: 1, cost: "0.9S" }
const TOOL: TraceSpan = { label: "Tool: relay_status", start: 32, duration: 22, depth: 2, cost: "$0.01" }
const SYNTHESIZE: TraceSpan = { label: "Synthesize answer", start: 58, duration: 30, cost: "1.2S" }
const SYNTHESIZE_LONG: TraceSpan = { label: "Synthesize answer", start: 58, duration: 38, cost: "1.4S" }

/* The trace streams in span by span, then the last span runs long. */
const STEPS: TraceSpan[][] = [
  [RETRIEVE, PLANNER],
  [RETRIEVE, PLANNER, TOOL],
  [RETRIEVE, PLANNER, TOOL, SYNTHESIZE],
  [RETRIEVE, PLANNER, TOOL, SYNTHESIZE_LONG],
]

const LOOP_MS = 2600

/* Living demo loop: advances the trace every 2.6s. Hover/focus pauses it,
   any user interaction hands over for good, and reduced motion never starts
   it (the initial two-span trace is already representative). */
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
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDownCapture: () => setEngaged(true),
    },
  }
}

export default function TraceWaterfallDemo() {
  const [step, setStep] = React.useState(0)
  const { pauseProps } = useLivingLoop(() => {
    setStep((value) => (value + 1) % STEPS.length)
  })

  return (
    <div {...pauseProps}>
      <TraceWaterfall spans={STEPS[step]} />
    </div>
  )
}
