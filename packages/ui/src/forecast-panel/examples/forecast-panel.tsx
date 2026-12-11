import * as React from "react"

import { ForecastPanel, type ForecastPoint } from "@kumi/ui/forecast-panel"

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
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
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
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const WEEK: ForecastPoint[] = [
  { label: "Mon", value: 42, low: 36, high: 49, confidence: 88 },
  { label: "Tue", value: 45, low: 38, high: 53, confidence: 84 },
  { label: "Wed", value: 41, low: 33, high: 50, confidence: 79 },
]

const MONTH: ForecastPoint[] = [
  { label: "Week 1", value: 38, low: 30, high: 47, confidence: 82 },
  { label: "Week 2", value: 47, low: 39, high: 56, confidence: 74 },
  { label: "Week 3", value: 44, low: 35, high: 54, confidence: 68 },
  { label: "Week 4", value: 52, low: 42, high: 63, confidence: 61 },
]

export function ForecastPanelExample() {
  const [horizon, setHorizon] = React.useState<"week" | "month">("week")
  const loop = useLivingLoop(() => setHorizon((value) => (value === "week" ? "month" : "week")))

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <ForecastPanel
        key={horizon}
        title={horizon === "week" ? "Demand forecast" : "Monthly forecast"}
        unit="k"
        points={horizon === "week" ? WEEK : MONTH}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs text-muted-foreground"
      >
        HORIZON {horizon === "week" ? "7 DAYS" : "30 DAYS"}
      </p>
    </div>
  )
}

export default ForecastPanelExample
