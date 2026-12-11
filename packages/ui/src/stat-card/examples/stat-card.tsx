import * as React from "react"

import { StatCard } from "@kumi/ui/stat-card"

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

const STAGES = [
  { value: "1,284", delta: "+14.2%", trend: "up" as const, points: [4, 6, 5, 8, 7, 10, 12, 14], word: "Rising" },
  { value: "1,102", delta: "-3.1%", trend: "down" as const, points: [14, 12, 13, 10, 11, 9, 10, 8], word: "Falling" },
  { value: "1,190", delta: "+0.0%", trend: "up" as const, points: [8, 9, 8, 10, 9, 10, 10, 11], word: "Holding" },
] as const

export default function StatCardDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage % STAGES.length]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xs flex-col gap-2">
      <StatCard
        label="Agent throughput"
        value={current.value}
        delta={current.delta}
        trend={current.trend}
        points={[...current.points]}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {current.word} · {current.delta}
      </p>
    </div>
  )
}
