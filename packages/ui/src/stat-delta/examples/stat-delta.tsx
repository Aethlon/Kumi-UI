import * as React from "react"

import { StatDelta } from "@kumi/ui/stat-delta"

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
  { value: "48,210", delta: 12.4, word: "Increased" },
  { value: "47,540", delta: -2.1, word: "Decreased" },
  { value: "47,540", delta: 0, word: "Unchanged" },
] as const

export default function StatDeltaDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage % STAGES.length]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-sm flex-col gap-3">
      <dl className="flex flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4">
        <StatDelta
          label="Active users"
          value={current.value}
          delta={current.delta}
          caption="30D"
          variant="divider"
        />
        <StatDelta label="Churn rate" value="1.8%" delta={-8.2} invertPolarity caption="30D" variant="divider" />
        <StatDelta label="p95 latency" value="184ms" delta={-12.1} invertPolarity caption="7D" variant="divider" />
        <StatDelta label="Failed deploys" value="3" delta={50} caption="7D" />
      </dl>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        ACTIVE USERS {current.word.toUpperCase()}
      </p>
    </div>
  )
}
