import { useState } from "react"

import { MetricsRow } from "@kumi/ui/metrics-row"
import type { MetricsRowItem } from "@kumi/ui/metrics-row"

const TODAY: MetricsRowItem[] = [
  { id: "latency", label: "p95 latency", value: 184, unit: "ms", delta: 2.1, status: "pass", detail: "Budget 250 ms" },
  { id: "errors", label: "Error rate", value: 0.42, unit: "%", delta: -8.2, status: "pass" },
  { id: "queue", label: "Queue depth", value: 128, delta: 14.0, status: "warn", detail: "Above 100" },
  { id: "cache", label: "Cache hit rate", value: 97.6, unit: "%", status: "pass" },
]

const WEEK: MetricsRowItem[] = [
  { id: "latency", label: "p95 latency", value: 201, unit: "ms", delta: -3.4, status: "pass", detail: "Budget 250 ms" },
  { id: "errors", label: "Error rate", value: 0.51, unit: "%", delta: 4.0, status: "warn" },
  { id: "queue", label: "Queue depth", value: 96, delta: -6.1, status: "pass", detail: "Above 100" },
  { id: "cache", label: "Cache hit rate", value: 96.9, unit: "%", delta: -0.7, status: "neutral" },
]

export default function MetricsRowDemo() {
  const [week, setWeek] = useState(false)

  return (
    <div className="grid w-full max-w-md gap-3">
      <MetricsRow metrics={week ? WEEK : TODAY} />
      <button
        type="button"
        aria-pressed={week}
        onClick={() => setWeek((current) => !current)}
        className="w-fit rounded-md border border-border/35 bg-card px-2.5 py-1.5 text-sm text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        {week ? "Show today" : "Show 7 days"}
      </button>
    </div>
  )
}
