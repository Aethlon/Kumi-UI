import * as React from "react"

import { CostWaterfall } from "@kumi/ui/cost-waterfall"
import type { CostWaterfallStep } from "@kumi/ui/cost-waterfall"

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

const SNAPSHOTS: CostWaterfallStep[][] = [
  [
    { label: "Planner", cost: 0.42, tokens: 18400 },
    { label: "Retrieval", cost: 0.18, tokens: 64200 },
    { label: "Tool calls", cost: 0.96, tokens: 38100 },
    { label: "Synthesis", cost: 1.24, tokens: 52900 },
    { label: "Guardrails", cost: 0.07, tokens: 8400 },
  ],
  [
    { label: "Planner", cost: 0.38, tokens: 17100 },
    { label: "Retrieval", cost: 0.31, tokens: 38800 },
    { label: "Tool calls", cost: 0.64, tokens: 29500 },
    { label: "Synthesis", cost: 0.98, tokens: 44100 },
    { label: "Guardrails", cost: 0.07, tokens: 8400 },
  ],
  [
    { label: "Planner", cost: 0.42, tokens: 18400 },
    { label: "Retrieval", cost: 0.18, tokens: 64200 },
    { label: "Tool calls", cost: 1.41, tokens: 51200 },
    { label: "Synthesis", cost: 1.24, tokens: 52900 },
    { label: "Guardrails", cost: 0.07, tokens: 8400 },
  ],
]

export default function CostWaterfallDemo() {
  const [index, setIndex] = React.useState(0)
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % SNAPSHOTS.length
    setIndex(indexRef.current)
  })

  return (
    <div {...loop.loopProps}>
      <CostWaterfall steps={SNAPSHOTS[index]} />
    </div>
  )
}
