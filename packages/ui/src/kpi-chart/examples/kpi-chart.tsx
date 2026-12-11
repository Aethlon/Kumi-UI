import * as React from "react"

import { KpiChart } from "@kumi/ui/kpi-chart"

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

const WEEK = [
  { label: "Mon", current: 1820, previous: 1640 },
  { label: "Tue", current: 2140, previous: 1790 },
  { label: "Wed", current: 2490, previous: 1920 },
  { label: "Thu", current: 2380, previous: 2050 },
  { label: "Fri", current: 2910, previous: 2210 },
  { label: "Sat", current: 3120, previous: 2420 },
  { label: "Sun", current: 3480, previous: 2680 },
]

const MONTH = [
  { label: "Week 1", current: 9200, previous: 8100 },
  { label: "Week 2", current: 10450, previous: 8900 },
  { label: "Week 3", current: 11800, previous: 9600 },
  { label: "Week 4", current: 14820, previous: 13200 },
]

export default function KpiChartDemo() {
  const [monthly, setMonthly] = React.useState(false)
  const loop = useLivingLoop(() => setMonthly((current) => !current))

  return (
    <div {...loop.loopProps} className="w-full">
      <KpiChart
        title={monthly ? "Completed runs this month" : "Completed runs"}
        value={monthly ? "14,820" : "3,480"}
        delta={monthly ? "+12.4%" : "+29.9%"}
        points={monthly ? MONTH : WEEK}
      />
    </div>
  )
}
