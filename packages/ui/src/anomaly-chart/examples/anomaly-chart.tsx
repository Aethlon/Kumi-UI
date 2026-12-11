import * as React from "react"

import { AnomalyChart, type AnomalyPoint } from "@kumi/ui/anomaly-chart"

/* Living preview: cycles three deterministic windows on a 2.6s loop (each
   remount replays the one-time line draw). Pauses on hover/focus, hands over
   permanently on the first interaction, and stays static under
   prefers-reduced-motion. */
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

const WINDOWS: { title: string; data: AnomalyPoint[] }[] = [
  {
    title: "Latency by minute",
    data: [
      { label: "12:00", value: 118 },
      { label: "12:05", value: 124 },
      { label: "12:10", value: 112 },
      { label: "12:15", value: 131 },
      { label: "12:20", value: 486, anomaly: true, note: "Spike coincides with the registry rebuild." },
      { label: "12:25", value: 126 },
      { label: "12:30", value: 119 },
      { label: "12:35", value: 402, anomaly: true, note: "Second spike; cache cold after restart." },
      { label: "12:40", value: 121 },
    ],
  },
  {
    title: "Latency by minute",
    data: [
      { label: "12:45", value: 122 },
      { label: "12:50", value: 129 },
      { label: "12:55", value: 118 },
      { label: "13:00", value: 388, anomaly: true, note: "Deploy window spike; p95 recovered by 13:05." },
      { label: "13:05", value: 124 },
      { label: "13:10", value: 117 },
    ],
  },
  {
    title: "Latency by minute",
    data: [
      { label: "13:15", value: 119 },
      { label: "13:20", value: 126 },
      { label: "13:25", value: 121 },
      { label: "13:30", value: 123 },
      { label: "13:35", value: 115 },
    ],
  },
]

export default function AnomalyChartDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % WINDOWS.length))
  const current = WINDOWS[stage % WINDOWS.length]

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <AnomalyChart key={stage} title={current.title} unit="ms" data={current.data} />
    </div>
  )
}
