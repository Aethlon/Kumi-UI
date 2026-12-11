import * as React from "react"

import { TestSummaryCard } from "@kumi/ui/test-summary-card"

const FAILURES = [3, 0, 1] as const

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

export function TestSummaryCardExample() {
  const [index, setIndex] = React.useState(0)
  const loop = useLivingLoop(() => {
    setIndex((value) => (value + 1) % FAILURES.length)
  })
  const failed = FAILURES[index % FAILURES.length]

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-4">
      <TestSummaryCard passed={1284 - failed} failed={failed} skipped={12} durationLabel="48s" />
      <TestSummaryCard title="Empty run" passed={0} failed={0} />
    </div>
  )
}

export default TestSummaryCardExample
