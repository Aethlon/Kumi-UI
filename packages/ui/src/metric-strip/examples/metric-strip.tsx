import { useState } from "react"

import { MetricStrip } from "@kumi/ui/metric-strip"
import type { MetricStripItem } from "@kumi/ui/metric-strip"

const TODAY: MetricStripItem[] = [
  { id: "sessions", label: "Sessions", value: 12849, delta: 12.4 },
  { id: "errors", label: "Errors", value: 37, delta: -8.2 },
  { id: "p95", label: "p95 latency", value: 184, unit: "ms", delta: 2.1 },
  { id: "uptime", label: "Uptime", value: 99.98, unit: "%" },
]

const YESTERDAY: MetricStripItem[] = [
  { id: "sessions", label: "Sessions", value: 11432, delta: 4.6 },
  { id: "errors", label: "Errors", value: 41, delta: 1.9 },
  { id: "p95", label: "p95 latency", value: 180, unit: "ms", delta: -0.8 },
  { id: "uptime", label: "Uptime", value: 99.95, unit: "%" },
]

export default function MetricStripDemo() {
  const [yesterday, setYesterday] = useState(false)

  return (
    <div className="grid w-full max-w-lg gap-3">
      <MetricStrip metrics={yesterday ? YESTERDAY : TODAY} />
      <button
        type="button"
        aria-pressed={yesterday}
        onClick={() => setYesterday((current) => !current)}
        className="w-fit rounded-md border border-border/35 bg-card px-2.5 py-1.5 text-sm text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        {yesterday ? "Show today" : "Show yesterday"}
      </button>
    </div>
  )
}
