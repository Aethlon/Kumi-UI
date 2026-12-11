import * as React from "react"

import { MonitorList, type MonitorListFilter } from "@kumi/ui/monitor-list"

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

const FILTERS: MonitorListFilter[] = ["all", "up", "degraded", "down"]

export function MonitorListExample() {
  const [filter, setFilter] = React.useState<MonitorListFilter>("all")
  const loop = useLivingLoop(() =>
    setFilter((current) => {
      const index = FILTERS.indexOf(current)
      return FILTERS[(index + 1) % FILTERS.length] ?? "all"
    }),
  )
  return (
    <div {...loop.loopProps} className="grid w-full max-w-xl gap-3">
      <MonitorList filter={filter} onFilterChange={setFilter} />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs text-muted-foreground uppercase"
      >
        Showing / {filter}
      </p>
    </div>
  )
}

export default MonitorListExample
