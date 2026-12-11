import * as React from "react"

import { BubbleChart } from "@kumi/ui/bubble-chart"

const REACH = [
  { label: "Alpha", x: 12, y: 30, size: 40 },
  { label: "Beta", x: 28, y: 18, size: 90 },
  { label: "Gamma", x: 45, y: 52, size: 65 },
  { label: "Delta", x: 61, y: 44, size: 120 },
]

const BUDGET = [
  { label: "Alpha", x: 20, y: 48, size: 70 },
  { label: "Beta", x: 36, y: 41, size: 55 },
  { label: "Gamma", x: 52, y: 29, size: 110 },
  { label: "Delta", x: 68, y: 22, size: 85 },
]

const STAGES = [
  { data: REACH, title: "Reach vs cost" },
  { data: BUDGET, title: "Budget vs cost" },
] as const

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

export default function BubbleChartDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <BubbleChart data={current.data} title={current.title} />
    </div>
  )
}
