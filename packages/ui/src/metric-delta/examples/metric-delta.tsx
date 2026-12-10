import * as React from "react"

import { MetricDelta } from "@kumi/ui/metric-delta"

const scenarios = [
  { id: "up", label: "Growth", value: "48,210", delta: 12.4, invertPolarity: false },
  { id: "down", label: "Decline", value: "31,904", delta: -4.8, invertPolarity: false },
  { id: "flat", label: "Flat", value: "27,118", delta: 0, invertPolarity: false },
  { id: "good-down", label: "Good down (churn)", value: "1.8%", delta: -8.2, invertPolarity: true },
] as const

export default function MetricDeltaDemo() {
  const [scenarioId, setScenarioId] = React.useState<string>("up")
  const scenario =
    scenarios.find((entry) => entry.id === scenarioId) ?? scenarios[0]

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Scenario">
        {scenarios.map((entry) => (
          <button
            key={entry.id}
            type="button"
            aria-pressed={entry.id === scenarioId}
            onClick={() => setScenarioId(entry.id)}
            className={
              entry.id === scenarioId
                ? "rounded-md border border-brand bg-accent px-3 py-1 text-xs font-normal text-foreground transition-[background-color,border-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                : "rounded-md border border-border/35 bg-card px-3 py-1 text-xs font-normal text-muted-foreground transition-[background-color,border-color,color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:border-border hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
            }
          >
            {entry.label}
          </button>
        ))}
      </div>
      <MetricDelta
        label="Active users"
        value={scenario.value}
        delta={scenario.delta}
        invertPolarity={scenario.invertPolarity}
        caption="vs previous 30 days"
      />
    </div>
  )
}
