import * as React from "react"

import { ErrorBudgetCard } from "@kumi/ui/error-budget-card"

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

const REMAINING_STEPS = [62, 48, 31, 18, 8]

export function ErrorBudgetCardExample() {
  const [index, setIndex] = React.useState(0)
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % REMAINING_STEPS.length
    setIndex(indexRef.current)
  })

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-4">
      <ErrorBudgetCard label="Checkout error budget" remainingPercent={REMAINING_STEPS[index]} totalMinutes={432} windowLabel="30D WINDOW" resetLabel="RESETS IN 6D" />
      <ErrorBudgetCard label="Search error budget" remainingPercent={18} totalMinutes={216} windowLabel="30D WINDOW" resetLabel="RESETS IN 11D" />
    </div>
  )
}

export default ErrorBudgetCardExample
