import * as React from "react"

import { GeneratedChartCard } from "@kumi/ui/generated-chart-card"

const DATASETS = [
  {
    title: "Weekly sessions",
    insight: "Thursday leads the week, up 18% on the daily average.",
    range: "MAR 2–8 · SESSIONS",
    unit: "sessions",
    data: [
      { label: "Monday", value: 118 },
      { label: "Tuesday", value: 134 },
      { label: "Wednesday", value: 129 },
      { label: "Thursday", value: 162 },
      { label: "Friday", value: 147 },
      { label: "Saturday", value: 96 },
      { label: "Sunday", value: 104 },
    ],
  },
  {
    title: "Tokens by relay",
    insight: "Relay A carries most traffic; Saturday drops to a weekend low.",
    range: "LAST 7 DAYS · TOKENS",
    unit: "tokens",
    data: [
      { label: "Mon", value: 42 },
      { label: "Tue", value: 88 },
      { label: "Wed", value: 64 },
      { label: "Thu", value: 121 },
      { label: "Fri", value: 97 },
      { label: "Sat", value: 38 },
      { label: "Sun", value: 71 },
    ],
  },
  {
    title: "Latency p95 by hour",
    insight: "Peak latency lands at 16:00, nearly double the overnight baseline.",
    range: "TODAY · MS P95",
    unit: "ms",
    data: [
      { label: "00", value: 182 },
      { label: "04", value: 164 },
      { label: "08", value: 205 },
      { label: "12", value: 171 },
      { label: "16", value: 238 },
      { label: "20", value: 176 },
    ],
  },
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

export default function GeneratedChartCardExample() {
  const [datasetIndex, setDatasetIndex] = React.useState(0)
  const loop = useLivingLoop(() =>
    setDatasetIndex((index) => (index + 1) % DATASETS.length),
  )
  const dataset = DATASETS[datasetIndex % DATASETS.length]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-4">
      <GeneratedChartCard
        title={dataset.title}
        data={[...dataset.data]}
        insight={dataset.insight}
        range={dataset.range}
        unit={dataset.unit}
        onRegenerate={() => {
          loop.handOver()
          setDatasetIndex((index) => (index + 1) % DATASETS.length)
        }}
      />
      <GeneratedChartCard
        title="Regenerate pending"
        data={[]}
        insight="Waiting for the model to return chart points."
        range="NO RANGE YET"
      />
    </div>
  )
}
