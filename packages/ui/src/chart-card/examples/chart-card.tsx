import * as React from "react"

import { ChartCard } from "@kumi/ui/chart-card"
import { Button } from "@kumi/ui/button"

const SERIES = {
  "7D": [42, 58, 51, 66, 61, 74, 69],
  "30D": [38, 44, 52, 47, 59, 64, 57, 70, 66, 73],
} as const

type Range = keyof typeof SERIES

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

export function ChartCardExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % 2))
  const range: Range = stage === 0 ? "7D" : "30D"
  const setRange = (next: Range) => {
    loop.handOver()
    setStage(next === "7D" ? 0 : 1)
  }
  const data = SERIES[range]
  const max = Math.max(...data)
  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <ChartCard
        title="Weekly runs"
        description="Agent runs completed per day"
        meta={range === "7D" ? "LAST 7D" : "LAST 30D"}
        actions={
          <>
            {(Object.keys(SERIES) as Range[]).map((option) => (
              <Button
                key={option}
                type="button"
                size="xs"
                variant={range === option ? "secondary" : "ghost"}
                aria-pressed={range === option}
                className="min-h-11"
                onClick={() => setRange(option)}
              >
                {option}
              </Button>
            ))}
          </>
        }
        footer={
          <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
            RANGE / {range} · POINTS {data.length} · PEAK {max}
          </p>
        }
      >
        <div className="flex h-32 items-end gap-1.5" role="img" aria-label={`Bar chart of ${range} runs, peak ${max}`}>
          {data.map((value, index) => (
            <div
              key={index}
              className="flex-1 rounded-t-md bg-brand/70 transition-[height] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
              style={{ height: `${(value / max) * 100}%`, transitionDelay: `${Math.min(index * 24, 240)}ms` }}
            />
          ))}
        </div>
      </ChartCard>
    </div>
  )
}

export default ChartCardExample
