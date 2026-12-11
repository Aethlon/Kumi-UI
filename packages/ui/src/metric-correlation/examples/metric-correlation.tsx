import * as React from "react"

import { MetricCorrelation, type MetricCorrelationFilter } from "@kumi/ui/metric-correlation"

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

const STAGES: MetricCorrelationFilter[] = ["all", "strong", "negative", "positive"]

export function MetricCorrelationExample() {
  const [stage, setStage] = React.useState(0)
  const [filterOverride, setFilterOverride] = React.useState<MetricCorrelationFilter | null>(null)
  const loop = useLivingLoop(() => {
    setFilterOverride(null)
    setStage((value) => (value + 1) % STAGES.length)
  })
  const filter = filterOverride ?? (STAGES[stage] ?? "all")

  return (
    <div {...loop.loopProps} className="grid w-full max-w-xl gap-4">
      <MetricCorrelation
        filter={filter}
        onFilterChange={(next) => setFilterOverride(next)}
      />
      <MetricCorrelation
        title="Cache behaviour"
        variant="plain"
        pairs={[
          { id: "hit-latency", left: "cache hit rate", right: "p95 latency", r: -0.72, samples: "N=2,048" },
          { id: "hit-errors", left: "cache hit rate", right: "error rate", r: -0.31 },
        ]}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        Filter: {filter}
      </p>
    </div>
  )
}

export default MetricCorrelationExample
