import * as React from "react"

import { ChartBrush } from "@kumi/ui/chart-brush"

const DATA = [3, 6, 4, 8, 5, 9, 7, 11, 8, 12, 9, 10, 13, 11, 14, 10, 12, 15, 11, 13, 16, 12, 14, 17, 13, 15, 12, 16, 18, 14]

const STAGES: Array<[number, number]> = [
  [4, 17],
  [0, 9],
  [10, 24],
  [18, 29],
  [7, 15],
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

export default function ChartBrushDemo() {
  const [brush, setBrush] = React.useState<[number, number]>(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setBrush(STAGES[stageRef.current])
  })
  const selected = DATA.slice(brush[0], brush[1] + 1)
  const total = selected.reduce((sum, value) => sum + value, 0)

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <ChartBrush
        data={DATA}
        label="Runs per hour"
        brush={brush}
        onBrushChange={(next) => {
          loop.handOver()
          setBrush(next)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {`SELECTED ${selected.length} PTS · SUM ${total} · AVG ${(total / Math.max(1, selected.length)).toFixed(1)}`}
      </p>
    </div>
  )
}
