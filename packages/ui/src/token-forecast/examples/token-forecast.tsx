import * as React from "react"

import { TokenForecast } from "@kumi/ui/token-forecast"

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

const HISTORY = [
  { label: "W41", value: 42_000 },
  { label: "W42", value: 47_500 },
  { label: "W43", value: 45_100 },
  { label: "W44", value: 53_800 },
  { label: "W45", value: 61_200 },
  { label: "W46", value: 58_900 },
  { label: "W47", value: 69_400 },
  { label: "W48", value: 74_600 },
]

const FORECAST = [
  { label: "W49", low: 68_000, mid: 79_000, high: 92_000 },
  { label: "W50", low: 70_000, mid: 84_000, high: 101_000 },
  { label: "W51", low: 71_000, mid: 89_000, high: 112_000 },
  { label: "W52", low: 72_000, mid: 94_000, high: 124_000 },
]

const SCALES = [1, 1.08, 1.16]

export default function TokenForecastDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % SCALES.length))
  const scale = SCALES[stage] ?? 1

  return (
    <div {...loop.loopProps} className="w-full">
      <TokenForecast
        history={HISTORY}
        forecast={FORECAST.map((point) => ({
          label: point.label,
          low: Math.round(point.low * scale),
          mid: Math.round(point.mid * scale),
          high: Math.round(point.high * scale),
        }))}
      />
    </div>
  )
}
