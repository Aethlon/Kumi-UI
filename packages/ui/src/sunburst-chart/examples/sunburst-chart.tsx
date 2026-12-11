import * as React from "react"

import { SunburstChart } from "@kumi/ui/sunburst-chart"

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

const DATASETS = [
  {
    word: "Requests",
    title: "Requests by surface, last 7 days",
    data: [
      {
        label: "Chat",
        value: 4200,
        children: [
          { label: "Composer sends", value: 2100 },
          { label: "Threads", value: 1400 },
          { label: "Search", value: 700 },
        ],
      },
      {
        label: "Agents",
        value: 2600,
        children: [
          { label: "Runs", value: 1500 },
          { label: "Tool calls", value: 700 },
          { label: "Reviews", value: 400 },
        ],
      },
      {
        label: "Files",
        value: 1800,
        children: [
          { label: "Uploads", value: 1100 },
          { label: "Previews", value: 700 },
        ],
      },
      {
        label: "Memory",
        value: 1200,
        children: [
          { label: "Reads", value: 800 },
          { label: "Writes", value: 400 },
        ],
      },
    ],
  },
  {
    word: "Errors",
    title: "Errors by surface, last 7 days",
    data: [
      {
        label: "Chat",
        value: 640,
        children: [
          { label: "Composer sends", value: 300 },
          { label: "Threads", value: 180 },
          { label: "Search", value: 160 },
        ],
      },
      {
        label: "Agents",
        value: 980,
        children: [
          { label: "Runs", value: 520 },
          { label: "Tool calls", value: 310 },
          { label: "Reviews", value: 150 },
        ],
      },
      {
        label: "Files",
        value: 420,
        children: [
          { label: "Uploads", value: 290 },
          { label: "Previews", value: 130 },
        ],
      },
      {
        label: "Memory",
        value: 210,
        children: [
          { label: "Reads", value: 140 },
          { label: "Writes", value: 70 },
        ],
      },
    ],
  },
]

export default function SunburstChartDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % DATASETS.length))
  const current = DATASETS[stage % DATASETS.length]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col items-center gap-2">
      {/* Keyed by dataset so each window fades its segments in once. */}
      <SunburstChart key={stage} title={current.title} data={current.data} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        SHOWING {current.word.toUpperCase()}
      </p>
    </div>
  )
}
