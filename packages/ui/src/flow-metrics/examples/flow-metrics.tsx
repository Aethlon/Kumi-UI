import * as React from "react"

import { FlowMetrics } from "@kumi/ui/flow-metrics"
import type { FlowStepMetric } from "@kumi/ui/flow-metrics"

const THIS_WEEK: FlowStepMetric[] = [
  { id: "signup", label: "Signup", value: 4200, delta: 6.1, detail: "Organic and paid combined." },
  { id: "verify", label: "Verified", value: 3480, delta: 4.2 },
  { id: "activate", label: "Activated", value: 1760, delta: -2.4, detail: "First project created." },
  { id: "subscribe", label: "Subscribed", value: 640, delta: 11.8 },
]

const LAST_WEEK: FlowStepMetric[] = [
  { id: "signup", label: "Signup", value: 3960, delta: 0 },
  { id: "verify", label: "Verified", value: 3340, delta: 0 },
  { id: "activate", label: "Activated", value: 1805, delta: 0 },
  { id: "subscribe", label: "Subscribed", value: 572, delta: 0 },
]

function FlowMetricsExample() {
  const [period, setPeriod] = React.useState<"this" | "last">("this")
  const steps = period === "this" ? THIS_WEEK : LAST_WEEK

  return (
    <div className="grid w-full gap-4">
      <FlowMetrics label="Onboarding flow" steps={steps} />
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: "this", label: "This week" },
            { id: "last", label: "Last week" },
          ] as const
        ).map((option) => {
          const active = period === option.id
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              onClick={() => setPeriod(option.id)}
              className={
                active
                  ? "rounded-lg border border-border/35 bg-foreground px-2.5 py-1.5 text-xs font-normal text-background transition-colors duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  : "rounded-lg border border-border/35 bg-muted/50 px-2.5 py-1.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
              }
            >
              {option.label}
            </button>
          )
        })}
        <span className="ml-auto font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {period === "this" ? "640 subscribed" : "572 subscribed"}
        </span>
      </div>
    </div>
  )
}

export { FlowMetricsExample }
export default FlowMetricsExample
