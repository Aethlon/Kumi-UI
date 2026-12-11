import * as React from "react"

import { InsightChart, type InsightPoint } from "@kumi/ui/insight-chart"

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

const STAGES: InsightPoint[][] = [
  [
    { label: "Mon", value: 42 },
    { label: "Tue", value: 58 },
    { label: "Wed", value: 51 },
    { label: "Thu", value: 84, insight: "Spike after the registry rebuild post.", highlight: true },
    { label: "Fri", value: 66 },
    { label: "Sat", value: 39, insight: "Weekend dip matches the usual pattern." },
    { label: "Sun", value: 47 },
  ],
  [
    { label: "Mon", value: 47 },
    { label: "Tue", value: 63 },
    { label: "Wed", value: 55 },
    { label: "Thu", value: 71, insight: "Follow-through held above the weekly mean." },
    { label: "Fri", value: 92, insight: "Friday peak after the changelog shipped.", highlight: true },
    { label: "Sat", value: 44 },
    { label: "Sun", value: 52 },
  ],
  [
    { label: "Mon", value: 38 },
    { label: "Tue", value: 49 },
    { label: "Wed", value: 88, insight: "Midweek spike matched the launch window.", highlight: true },
    { label: "Thu", value: 64 },
    { label: "Fri", value: 70 },
    { label: "Sat", value: 41 },
    { label: "Sun", value: 45, insight: "Sunday recovered to the weekend baseline." },
  ],
]

export default function InsightChartDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <InsightChart title="Weekly mentions" unit="mentions" data={STAGES[stage] ?? STAGES[0]} />
    </div>
  )
}
