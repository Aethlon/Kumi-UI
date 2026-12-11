import * as React from "react"

import { KpiDelta } from "@kumi/ui/kpi-delta"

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

const scenarios = [
  {
    id: "revenue",
    props: { label: "Monthly revenue", value: "$1.24M", delta: 8.6, caption: "vs last quarter" },
    trend: [62, 71, 68, 84, 96, 110, 124],
  },
  {
    id: "latency",
    props: {
      label: "p95 latency",
      value: "184ms",
      delta: -12.1,
      invertPolarity: true,
      caption: "vs last week",
    },
    trend: [240, 228, 235, 210, 198, 190, 184],
  },
  {
    id: "errors",
    props: { label: "Failed runs", value: "312", delta: 22.5, caption: "vs last week" },
    trend: [180, 210, 196, 240, 275, 290, 312],
  },
] as const

export default function KpiDeltaDemo() {
  const [scenarioIndex, setScenarioIndex] = React.useState(0)
  const loop = useLivingLoop(() => {
    setScenarioIndex((current) => (current + 1) % scenarios.length)
  })
  const scenario = scenarios[scenarioIndex]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-sm flex-col gap-3">
      <KpiDelta {...scenario.props} trend={[...scenario.trend]} />
    </div>
  )
}
