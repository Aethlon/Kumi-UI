import * as React from "react"

import { RadarChart } from "@kumi/ui/radar-chart"

const CURRENT = [
  { label: "Speed", value: 80 },
  { label: "Quality", value: 65 },
  { label: "Cost", value: 45 },
  { label: "Support", value: 90 },
  { label: "Docs", value: 55 },
]

const TARGET = [
  { label: "Speed", value: 85 },
  { label: "Quality", value: 80 },
  { label: "Cost", value: 60 },
  { label: "Support", value: 90 },
  { label: "Docs", value: 75 },
]

const DATASETS = [CURRENT, TARGET] as const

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

export default function RadarChartDemo() {
  const [viewIndex, setViewIndex] = React.useState(0)
  const loop = useLivingLoop(() => {
    setViewIndex((value) => (value + 1) % DATASETS.length)
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <RadarChart data={DATASETS[viewIndex % DATASETS.length]} title="Agent profile" max={100} />
    </div>
  )
}
