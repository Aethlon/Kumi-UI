import * as React from "react"

import { ChartGridlines, type ChartGridlinesOrientation } from "@kumi/ui/chart-gridlines"

const STAGES: Array<{
  orientation: ChartGridlinesOrientation
  count: number
  dashed: boolean
  label: string
  bars: number[]
}> = [
  { orientation: "horizontal", count: 4, dashed: false, label: "SOLID", bars: [55, 78, 64, 90, 72] },
  { orientation: "both", count: 6, dashed: true, label: "DASHED", bars: [70, 52, 84, 62, 95] },
  { orientation: "vertical", count: 3, dashed: false, label: "SOLID", bars: [40, 66, 58, 80, 64] },
  { orientation: "horizontal", count: 8, dashed: true, label: "DASHED", bars: [82, 60, 92, 74, 88] },
]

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

export function ChartGridlinesExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage]
  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <div className="relative h-44 overflow-hidden rounded-xl border border-border/35 bg-card shadow-[var(--shadow-surface)]">
        <ChartGridlines
          orientation={current.orientation}
          count={current.count}
          variant={current.dashed ? "dashed" : "solid"}
          labels={
            current.orientation === "horizontal"
              ? ["800", "600", "400", "200", "100", "75", "50", "25"].slice(0, current.count)
              : undefined
          }
          className="absolute inset-0"
        />
        <div className="absolute inset-x-4 bottom-4 flex h-24 items-end gap-2" aria-hidden="true">
          {current.bars.map((value, index) => (
            <div
              key={index}
              className="flex-1 rounded-t-md bg-brand/60 transition-[height] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
              style={{ height: `${value}%`, transitionDelay: `${Math.min(index * 24, 240)}ms` }}
            />
          ))}
        </div>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        GRID / {current.orientation.toUpperCase()} · {current.count} LINES · {current.label}
      </p>
    </div>
  )
}

export default ChartGridlinesExample
