import * as React from "react"

import { ForecastChart } from "@kumi/ui/forecast-chart"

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

const STAGES = [
  {
    actual: [
      { label: "Mon", value: 42 },
      { label: "Tue", value: 58 },
      { label: "Wed", value: 51 },
      { label: "Thu", value: 84 },
    ],
    forecast: [
      { label: "Fri", value: 76, lower: 61, upper: 92 },
      { label: "Sat", value: 44, lower: 31, upper: 59 },
      { label: "Sun", value: 52, lower: 36, upper: 71 },
    ],
  },
  {
    actual: [
      { label: "Tue", value: 58 },
      { label: "Wed", value: 51 },
      { label: "Thu", value: 84 },
      { label: "Fri", value: 76 },
    ],
    forecast: [
      { label: "Sat", value: 48, lower: 34, upper: 63 },
      { label: "Sun", value: 55, lower: 39, upper: 74 },
      { label: "Mon", value: 66, lower: 48, upper: 86 },
    ],
  },
  {
    actual: [
      { label: "Wed", value: 51 },
      { label: "Thu", value: 84 },
      { label: "Fri", value: 76 },
      { label: "Sat", value: 48 },
    ],
    forecast: [
      { label: "Sun", value: 57, lower: 41, upper: 76 },
      { label: "Mon", value: 69, lower: 50, upper: 90 },
      { label: "Tue", value: 61, lower: 44, upper: 81 },
    ],
  },
] as const

export default function ForecastChartDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage] ?? STAGES[0]

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <ForecastChart
        key={stage}
        title="Daily mentions"
        unit="mentions"
        actual={current.actual.map((point) => ({ ...point }))}
        forecast={current.forecast.map((point) => ({ ...point }))}
      />
    </div>
  )
}
