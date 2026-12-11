import * as React from "react"

import { EvalDashboard } from "@kumi/ui/eval-dashboard"
import type { EvalMetric } from "@kumi/ui/eval-dashboard"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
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
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const STAGES: EvalMetric[][] = [
  [
    { label: "Faithfulness", score: 0.92 },
    { label: "Answer relevance", score: 0.88 },
    { label: "Tool accuracy", score: 0.79 },
    { label: "Safety", score: 0.97 },
  ],
  [
    { label: "Faithfulness", score: 0.84 },
    { label: "Answer relevance", score: 0.91 },
    { label: "Tool accuracy", score: 0.63 },
    { label: "Safety", score: 0.97 },
  ],
  [
    { label: "Faithfulness", score: 0.71 },
    { label: "Answer relevance", score: 0.82 },
    { label: "Tool accuracy", score: 0.58 },
    { label: "Safety", score: 0.9 },
  ],
]

export default function EvalDashboardDemo() {
  const [index, setIndex] = React.useState(0)
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % STAGES.length
    setIndex(indexRef.current)
  })

  return (
    <div {...loop.loopProps}>
      <EvalDashboard metrics={STAGES[index]} />
    </div>
  )
}
