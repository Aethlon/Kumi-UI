import * as React from "react"

import { Button } from "@kumi/ui/button"
import { CostBreakdown, type CostBreakdownItem } from "@kumi/ui/cost-breakdown"

const ITEMS: CostBreakdownItem[] = [
  { label: "gpt-5 · reasoning", cost: 3.84, calls: 412, tokens: 512000 },
  { label: "gpt-5 · chat", cost: 0.92, calls: 618, tokens: 388000 },
  { label: "vector_search", cost: 0.31, calls: 210, tokens: 96000 },
  { label: "fetch_telemetry", cost: 0.14, calls: 96, tokens: 41000 },
]

const LOOP_MS = 2600

/* Living demo loop: flips the cost ordering every 2.6s. Hover/focus pauses
   it, the sort button hands over for good, and reduced motion never starts
   it. */
function useLivingLoop(tick: () => void, intervalMs = LOOP_MS) {
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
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
    if (engaged || paused || reduced) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, reduced, intervalMs])

  return {
    handOver: () => setEngaged(true),
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export function CostBreakdownExample() {
  const [sorted, setSorted] = React.useState(false)
  const { handOver, pauseProps } = useLivingLoop(() => setSorted((value) => !value))
  const items = sorted ? [...ITEMS].sort((a, b) => b.cost - a.cost) : [...ITEMS].reverse()

  return (
    <div className="grid w-full max-w-md gap-3" {...pauseProps}>
      <CostBreakdown items={items} />
      <Button
        type="button"
        size="sm"
        variant="secondary"
        className="min-h-11 w-fit sm:min-h-7"
        onClick={() => {
          handOver()
          setSorted((value) => !value)
        }}
      >
        {sorted ? "Show run order" : "Sort by cost"}
      </Button>
    </div>
  )
}

export default CostBreakdownExample
