import * as React from "react"

import { QuotaBar } from "@kumi/ui/quota-bar"

/* Deterministic usage cycle, including one step past the warning threshold
   so the printed WARNING state and amber fill both appear. */
const STAGES = [720, 260, 540, 780, 940] as const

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

export function QuotaBarExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => {
    setStage((value) => (value + 1) % STAGES.length)
  })

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-4">
      <QuotaBar
        label="Requests / min"
        used={STAGES[stage % STAGES.length]}
        quota={1000}
        resetLabel="Resets each minute"
      />
      <QuotaBar label="Exports / day" used={18} quota={20} resetLabel="Resets 00:00 UTC" />
    </div>
  )
}

export default QuotaBarExample
