import { useState } from "react"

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

export function ModelMetricsExample() {
  const [sort, setSort] = useState<SortKey>("quality")
  const entries = [...ENTRIES].sort(SORTERS[sort])

  return (
    <div className="grid w-full max-w-xl gap-3">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Sort metrics">
        {(Object.keys(SORTERS) as SortKey[]).map((key) => (
          <Button
            key={key}
            type="button"
            size="sm"
            variant={sort === key ? "default" : "outline"}
            aria-pressed={sort === key}
            onClick={() => setSort(key)}
          >
            {key === "quality" ? "Top quality" : key === "latency" ? "Fastest" : "Cheapest"}
          </Button>
        ))}
      </div>
      <ModelMetrics entries={entries} />
    </div>
  )
}
