import * as React from "react"

import { Button } from "@kumi/ui/button"
import { ModelMetrics, type ModelMetricsEntry } from "@kumi/ui/model-metrics"

const ENTRIES: ModelMetricsEntry[] = [
  { id: "flash", label: "Flash", provider: "Aethlon", quality: 78, latencyMs: 420, costPer1M: 0.38, tokensPerSecond: 118 },
  { id: "balanced", label: "Balanced", provider: "Aethlon", quality: 88, latencyMs: 980, costPer1M: 3.13, tokensPerSecond: 64 },
  { id: "frontier", label: "Frontier", provider: "North", quality: 96, latencyMs: 2400, costPer1M: 10, tokensPerSecond: 31 },
]

type SortKey = "quality" | "latency" | "cost"

const SORTERS: Record<SortKey, (a: ModelMetricsEntry, b: ModelMetricsEntry) => number> = {
  quality: (a, b) => b.quality - a.quality,
  latency: (a, b) => (a.latencyMs ?? 0) - (b.latencyMs ?? 0),
  cost: (a, b) => (a.costPer1M ?? 0) - (b.costPer1M ?? 0),
}

const ORDER: SortKey[] = ["quality", "latency", "cost"]
const LOOP_MS = 2600

/* Living demo loop: rotates the sort key every 2.6s so the best-in-class
   markers move. Hover/focus pauses it, any sort click hands over for good, and
   reduced motion never starts it. */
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

export function ModelMetricsExample() {
  const [sort, setSort] = React.useState<SortKey>("quality")
  const { handOver, pauseProps } = useLivingLoop(() =>
    setSort((value) => ORDER[(ORDER.indexOf(value) + 1) % ORDER.length] ?? "quality"),
  )
  const entries = [...ENTRIES].sort(SORTERS[sort])

  return (
    <div className="grid w-full max-w-xl gap-3" {...pauseProps}>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Sort metrics">
        {(Object.keys(SORTERS) as SortKey[]).map((key) => (
          <Button
            key={key}
            type="button"
            size="sm"
            variant={sort === key ? "default" : "outline"}
            aria-pressed={sort === key}
            onClick={() => {
              handOver()
              setSort(key)
            }}
          >
            {key === "quality" ? "Top quality" : key === "latency" ? "Fastest" : "Cheapest"}
          </Button>
        ))}
      </div>
      <ModelMetrics entries={entries} />
    </div>
  )
}

export default ModelMetricsExample
