import * as React from "react"

import { KpiDelta } from "@kumi/ui/kpi-delta"

const scenarios = [
  {
    id: "revenue",
    label: "Revenue up",
    props: { label: "Monthly revenue", value: "$1.24M", delta: 8.6, caption: "vs last quarter" },
    trend: [62, 71, 68, 84, 96, 110, 124],
  },
  {
    id: "latency",
    label: "Latency down (good)",
    props: {
      label: "p95 latency",
      value: "184ms",
      delta: -12.1,
      invertPolarity: true,
      caption: "vs last week",
    },
    trend: [240, 228, 235, 210, 198, 190, 184],
  },
  {
    id: "errors",
    label: "Errors up (bad)",
    props: { label: "Failed runs", value: "312", delta: 22.5, caption: "vs last week" },
    trend: [180, 210, 196, 240, 275, 290, 312],
  },
] as const

export default function KpiDeltaDemo() {
  const [scenarioId, setScenarioId] = React.useState<string>("revenue")
  const scenario =
    scenarios.find((entry) => entry.id === scenarioId) ?? scenarios[0]

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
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
      <KpiDelta {...scenario.props} trend={[...scenario.trend]} />
    </div>
  )
}
