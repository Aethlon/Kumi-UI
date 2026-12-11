import * as React from "react"

import { TokenBudget } from "@kumi/ui/token-budget"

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

const RUN_PHASES: number[][] = [
  [12400, 9800, 21300, 31600, 15200, 27400, 11800, 19800, 33100, 14300, 22600, 16900],
  [11800, 14200, 19800, 26400, 17300, 22900, 12600, 21400, 29800, 15800, 24100, 18200],
  [13100, 10400, 22600, 28100, 16400, 24800, 11200, 20600, 30500, 14900, 21800, 17600],
]

export default function TokenBudgetDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % RUN_PHASES.length))
  const runs = (RUN_PHASES[stage] ?? RUN_PHASES[0]).map((tokens, index) => ({
    id: `run-${index + 1}`,
    tokens,
  }))

  return (
    <div {...loop.loopProps} className="w-full">
      <TokenBudget limit={25000} runs={runs} />
    </div>
  )
}
