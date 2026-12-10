import * as React from "react"

import { FunnelMetrics } from "@kumi/ui/funnel-metrics"
import type { FunnelStageMetric } from "@kumi/ui/funnel-metrics"

const STAGES: FunnelStageMetric[] = [
  { id: "visits", label: "Visits", value: 12000, detail: "All landing sessions in the period." },
  { id: "signups", label: "Signups", value: 4800 },
  { id: "activated", label: "Activated", value: 2150, detail: "Created a first project." },
  { id: "paid", label: "Paid", value: 640 },
]

function FunnelMetricsExample() {
  const [showDropOff, setShowDropOff] = React.useState(true)

  return (
    <div className="grid w-full max-w-xl gap-4">
      <FunnelMetrics label="Activation funnel" stages={STAGES} showDropOff={showDropOff} />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          aria-pressed={showDropOff}
          onClick={() => setShowDropOff((s) => !s)}
          className="rounded-lg border border-border/35 bg-muted/50 px-2.5 py-1.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {showDropOff ? "Drop-off shown" : "Drop-off hidden"}
        </button>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          5.3% visit-to-paid
        </span>
      </div>
    </div>
  )
}

export { FunnelMetricsExample }
export default FunnelMetricsExample
