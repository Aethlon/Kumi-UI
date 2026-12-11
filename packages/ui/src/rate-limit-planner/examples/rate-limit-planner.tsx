import * as React from "react"

import { RateLimitPlanner } from "@kumi/ui/rate-limit-planner"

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
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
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
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const LABELS = ["00", "03", "06", "09", "12", "15", "18", "21"] as const

const STAGES: number[][] = [
  [4200, 3100, 6800, 17400, 22800, 19600, 15200, 9100],
  [3800, 2900, 6200, 15200, 19800, 17100, 13400, 8200],
  [4600, 3400, 7400, 18900, 24900, 21400, 16700, 9900],
]

export default function RateLimitPlannerDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const planned = STAGES[stage] ?? STAGES[0]

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <RateLimitPlanner
        adjustable
        hours={LABELS.map((label, index) => ({
          label,
          planned: planned[index] ?? 0,
          limit: 20000,
        }))}
      />
    </div>
  )
}
