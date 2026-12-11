import * as React from "react"

import { MetricDelta } from "@kumi/ui/metric-delta"

const scenarios = [
  { id: "up", label: "Growth", value: "48,210", delta: 12.4, invertPolarity: false },
  { id: "down", label: "Decline", value: "31,904", delta: -4.8, invertPolarity: false },
  { id: "flat", label: "Flat", value: "27,118", delta: 0, invertPolarity: false },
  { id: "good-down", label: "Good down (churn)", value: "1.8%", delta: -8.2, invertPolarity: true },
] as const

/* Living preview: cycles the delta scenario every 2.6s so tone and direction
   visibly change. Pauses on hover/focus, hands over permanently on first
   interaction, static under prefers-reduced-motion. */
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

  return {
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: () => setEngaged(true),
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") setEngaged(true)
      },
    },
  }
}

export default function MetricDeltaDemo() {
  const [index, setIndex] = React.useState(0)
  const loop = useLivingLoop(() => setIndex((current) => (current + 1) % scenarios.length))
  const scenario = scenarios[index]

  return (
    <div {...loop.loopProps} className="flex flex-col gap-4">
      <MetricDelta
        label="Active users"
        value={scenario.value}
        delta={scenario.delta}
        invertPolarity={scenario.invertPolarity}
        caption="vs previous 30 days"
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {scenario.label.toUpperCase()}
      </p>
    </div>
  )
}
