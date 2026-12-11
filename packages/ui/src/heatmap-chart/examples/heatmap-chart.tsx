import * as React from "react"

import { HeatmapChart } from "@kumi/ui/heatmap-chart"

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

const RUNS = [
  { label: "Mon", values: [3, 7, 12, 5] },
  { label: "Tue", values: [9, 4, 6, 14] },
  { label: "Wed", values: [2, 11, 8, 6] },
  { label: "Thu", values: [6, 5, 15, 9] },
]

const ERRORS = [
  { label: "Mon", values: [0, 1, 2, 0] },
  { label: "Tue", values: [1, 0, 3, 2] },
  { label: "Wed", values: [0, 2, 1, 0] },
  { label: "Thu", values: [2, 1, 4, 1] },
]

const COLUMNS = ["00:00", "06:00", "12:00", "18:00"]

export default function HeatmapChartDemo() {
  const [view, setView] = React.useState<"runs" | "errors">("runs")
  const loop = useLivingLoop(() => setView((current) => (current === "runs" ? "errors" : "runs")))
  const isRuns = view === "runs"

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <HeatmapChart
        rows={isRuns ? RUNS : ERRORS}
        columns={COLUMNS}
        title={isRuns ? "Runs by hour" : "Errors by hour"}
      />
    </div>
  )
}
