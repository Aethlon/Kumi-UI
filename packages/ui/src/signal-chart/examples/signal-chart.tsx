import * as React from "react"

import { SignalChart } from "@kumi/ui/signal-chart"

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
  [
    { label: "08:00", value: 0.62 },
    { label: "09:00", value: 0.68 },
    { label: "10:00", value: 0.74 },
    { label: "11:00", value: 0.79 },
    { label: "12:00", value: 0.66 },
    { label: "13:00", value: 0.83 },
    { label: "14:00", value: 0.71 },
  ],
  [
    { label: "08:00", value: 0.58 },
    { label: "09:00", value: 0.63 },
    { label: "10:00", value: 0.66 },
    { label: "11:00", value: 0.69 },
    { label: "12:00", value: 0.64 },
    { label: "13:00", value: 0.72 },
    { label: "14:00", value: 0.68 },
  ],
] as const

export default function SignalChartDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <SignalChart
        title="Confidence drift"
        unit="score"
        threshold={0.7}
        thresholdLabel="Alert at"
        data={[...STAGES[stage]]}
      />
    </div>
  )
}
