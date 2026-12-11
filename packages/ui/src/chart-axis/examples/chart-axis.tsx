import * as React from "react"

import { ChartAxis } from "@kumi/ui/chart-axis"

const STAGES = [
  { orientation: "x", max: 100, tickCount: 5, label: "Runs per day axis" },
  { orientation: "y", max: 1000, tickCount: 5, label: "Runs axis" },
  { orientation: "x", max: 100, tickCount: 9, label: "Runs per day axis" },
  { orientation: "y", max: 1000, tickCount: 3, label: "Runs axis" },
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

export function ChartAxisExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage]
  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <div className="rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-surface)]">
        {current.orientation === "x" ? (
          <ChartAxis
            orientation="x"
            min={0}
            max={current.max}
            tickCount={current.tickCount}
            formatValue={(value) => `${Math.round(value)}`}
            label={current.label}
          />
        ) : (
          <ChartAxis
            orientation="y"
            min={0}
            max={current.max}
            tickCount={current.tickCount}
            formatValue={(value) => `${Math.round(value / 100) * 100}`}
            label={current.label}
          />
        )}
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        AXIS / {current.orientation.toUpperCase()} · TICKS {current.tickCount}
      </p>
    </div>
  )
}

export default ChartAxisExample
