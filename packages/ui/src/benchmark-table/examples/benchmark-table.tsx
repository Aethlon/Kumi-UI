import * as React from "react"

import { BenchmarkTable, type BenchmarkTableRun } from "@kumi/ui/benchmark-table"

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

const RUNS: BenchmarkTableRun[] = [
  {
    id: "baseline",
    label: "main",
    commit: "a1b2c3d",
    status: "passed",
    metrics: { render: 18.0, bundle: 214, ttfb: 92 },
  },
  {
    id: "pr-42",
    label: "pr-42",
    commit: "e4f5a6b",
    status: "passed",
    metrics: { render: 12.4, bundle: 209, ttfb: 88 },
  },
  {
    id: "pr-43",
    label: "pr-43",
    commit: "c7d8e9f",
    status: "failed",
    metrics: { render: 21.6, bundle: 260, ttfb: 101 },
  },
]

export default function BenchmarkTableExample() {
  const [ascending, setAscending] = React.useState(false)
  const loop = useLivingLoop(() => setAscending((value) => !value))
  const runs = [...RUNS].sort((a, b) =>
    ascending
      ? (a.metrics.render ?? 0) - (b.metrics.render ?? 0)
      : (b.metrics.render ?? 0) - (a.metrics.render ?? 0),
  )

  return (
    <div {...loop.loopProps} className="flex w-full max-w-2xl flex-col items-start gap-3">
      <BenchmarkTable
        runs={runs}
        baselineRunId="baseline"
        metricLabels={{ render: "Render ms", bundle: "Bundle KB", ttfb: "TTFB ms" }}
      />
    </div>
  )
}
