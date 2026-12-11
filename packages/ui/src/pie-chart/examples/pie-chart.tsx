import * as React from "react"

import { PieChart } from "@kumi/ui/pie-chart"

const RUNS = [
  { label: "Search", value: 50 },
  { label: "Draft", value: 30 },
  { label: "Review", value: 20 },
]

const TOKENS = [
  { label: "Input", value: 62 },
  { label: "Output", value: 28 },
  { label: "Cached", value: 10 },
]

const DATASETS = [
  { id: "runs", title: "Run share", data: RUNS },
  { id: "tokens", title: "Token share", data: TOKENS },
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

export default function PieChartDemo() {
  const [viewIndex, setViewIndex] = React.useState(0)
  const loop = useLivingLoop(() => {
    setViewIndex((value) => (value + 1) % DATASETS.length)
  })
  const dataset = DATASETS[viewIndex % DATASETS.length]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <PieChart data={dataset.data} title={dataset.title} />
    </div>
  )
}
