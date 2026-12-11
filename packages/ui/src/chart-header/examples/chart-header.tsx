import * as React from "react"

import { ChartHeader } from "@kumi/ui/chart-header"
import { Button } from "@kumi/ui/button"

const RANGES = {
  "7D": { insight: "Runs up 12% week over week", tone: "up" as const, meta: "UPDATED 08:42 · LAST 7D" },
  "30D": { insight: "Runs up 4% against plan", tone: "up" as const, meta: "UPDATED 08:42 · LAST 30D" },
  "90D": { insight: "Runs flat after the March dip", tone: "flat" as const, meta: "UPDATED 08:42 · LAST 90D" },
} as const

type Range = keyof typeof RANGES
const RANGE_KEYS = Object.keys(RANGES) as Range[]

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

export function ChartHeaderExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % RANGE_KEYS.length))
  const range = RANGE_KEYS[stage]
  const current = RANGES[range]
  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <ChartHeader
        title="Agent runs"
        insight={current.insight}
        insightTone={current.tone}
        meta={current.meta}
        badgeLabel="LIVE"
        actions={
          <>
            {RANGE_KEYS.map((option) => (
              <Button
                key={option}
                type="button"
                size="xs"
                variant={range === option ? "secondary" : "ghost"}
                aria-pressed={range === option}
                className="min-h-11"
                onClick={() => {
                  loop.handOver()
                  setStage(RANGE_KEYS.indexOf(option))
                }}
              >
                {option}
              </Button>
            ))}
          </>
        }
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        RANGE / {range}
      </p>
    </div>
  )
}

export default ChartHeaderExample
