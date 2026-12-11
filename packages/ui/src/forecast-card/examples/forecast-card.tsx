import * as React from "react"

import { ForecastCard } from "@kumi/ui/forecast-card"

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

const SCENARIOS = [
  { label: "Base case", predictedValue: 1240, low: 980, high: 1510, confidence: 78 },
  { label: "Upside", predictedValue: 1560, low: 1320, high: 1840, confidence: 64 },
  { label: "Downside", predictedValue: 910, low: 640, high: 1140, confidence: 71 },
] as const

function formatUsers(value: number) {
  return new Intl.NumberFormat("en-US").format(Math.round(value))
}

export default function ForecastCardDemo() {
  const [index, setIndex] = React.useState(0)
  const loop = useLivingLoop(() => setIndex((value) => (value + 1) % SCENARIOS.length))
  const scenario = SCENARIOS[index] ?? SCENARIOS[0]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <ForecastCard
        title="Active trials forecast"
        predictedValue={scenario.predictedValue}
        low={scenario.low}
        high={scenario.high}
        unit="accounts"
        horizon="NEXT 7D"
        confidence={scenario.confidence}
        formatValue={formatUsers}
        time="08:42"
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase"
      >
        {scenario.label} · Conf {scenario.confidence}%
      </p>
    </div>
  )
}
