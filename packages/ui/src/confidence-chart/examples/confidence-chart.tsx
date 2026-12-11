import * as React from "react"

import { ConfidenceChart } from "@kumi/ui/confidence-chart"
import type { ConfidencePoint } from "@kumi/ui/confidence-chart"

/* Living preview: the plotted runs cycle deterministically (the chart
   reruns its one-time mount animation per stage), pauses on hover/focus,
   hands over permanently on the first interaction, and stays static under
   prefers-reduced-motion. */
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

const STAGES: ConfidencePoint[][] = [
  [
    { label: "Run 1", mean: 0.81, lower: 0.76, upper: 0.86 },
    { label: "Run 2", mean: 0.78, lower: 0.71, upper: 0.85 },
    { label: "Run 3", mean: 0.84, lower: 0.8, upper: 0.88 },
    { label: "Run 4", mean: 0.69, lower: 0.56, upper: 0.82 },
    { label: "Run 5", mean: 0.88, lower: 0.84, upper: 0.92 },
    { label: "Run 6", mean: 0.86, lower: 0.79, upper: 0.93 },
  ],
  [
    { label: "Run 1", mean: 0.83, lower: 0.79, upper: 0.87 },
    { label: "Run 2", mean: 0.8, lower: 0.74, upper: 0.86 },
    { label: "Run 3", mean: 0.86, lower: 0.82, upper: 0.9 },
    { label: "Run 4", mean: 0.74, lower: 0.64, upper: 0.84 },
    { label: "Run 5", mean: 0.89, lower: 0.85, upper: 0.93 },
    { label: "Run 6", mean: 0.87, lower: 0.81, upper: 0.93 },
  ],
  [
    { label: "Run 1", mean: 0.79, lower: 0.72, upper: 0.86 },
    { label: "Run 2", mean: 0.84, lower: 0.78, upper: 0.9 },
    { label: "Run 3", mean: 0.82, lower: 0.76, upper: 0.88 },
    { label: "Run 4", mean: 0.77, lower: 0.66, upper: 0.88 },
    { label: "Run 5", mean: 0.85, lower: 0.8, upper: 0.9 },
    { label: "Run 6", mean: 0.88, lower: 0.83, upper: 0.93 },
  ],
]

export default function ConfidenceChartDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((prev) => (prev + 1) % STAGES.length))

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <ConfidenceChart key={stage} title="Model score by run" unit="score" data={STAGES[stage] ?? STAGES[0]} />
    </div>
  )
}
