import * as React from "react"

import { CostTracker } from "@kumi/ui/cost-tracker"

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

const SNAPSHOTS = [
  { totalCost: 6.2, tokens: 241000, runs: 44 },
  { totalCost: 12.8, tokens: 486000, runs: 83 },
  { totalCost: 18.42, tokens: 684000, runs: 128 },
  { totalCost: 26.9, tokens: 912000, runs: 161 },
]

export default function CostTrackerDemo() {
  const [index, setIndex] = React.useState(2)
  const indexRef = React.useRef(2)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % SNAPSHOTS.length
    setIndex(indexRef.current)
  })

  const snap = SNAPSHOTS[index]

  return (
    <div {...loop.loopProps}>
      <CostTracker totalCost={snap.totalCost} tokens={snap.tokens} runs={snap.runs} budget={25} />
    </div>
  )
}
