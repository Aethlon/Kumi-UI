import * as React from "react"

import { SwimlaneChart } from "@kumi/ui/swimlane-chart"
import type { SwimlaneBlock, SwimlaneDef } from "@kumi/ui/swimlane-chart"

const LANES: SwimlaneDef[] = [
  { id: "design", label: "Design" },
  { id: "build", label: "Build" },
  { id: "qa", label: "QA" },
]

const BLOCKS: SwimlaneBlock[] = [
  { id: "wireframes", laneId: "design", label: "Wireframes", start: 0, end: 18, status: "complete", progress: 100 },
  { id: "ui-kit", laneId: "design", label: "UI kit", start: 16, end: 38, status: "active", progress: 65 },
  { id: "api", laneId: "build", label: "API layer", start: 22, end: 58, status: "active", progress: 40 },
  { id: "frontend", laneId: "build", label: "Frontend", start: 52, end: 84, status: "pending" },
  { id: "usability", laneId: "qa", label: "Usability test", start: 44, end: 62, status: "blocked", progress: 20 },
  { id: "regression", laneId: "qa", label: "Regression pass", start: 80, end: 100, status: "pending" },
]

function SwimlaneChartExample() {
  const [laneFilter, setLaneFilter] = React.useState<string>("all")
  const lanes = laneFilter === "all" ? LANES : LANES.filter((lane) => lane.id === laneFilter)

  return (
    <div className="grid w-full max-w-2xl gap-4">
      <SwimlaneChart
        label="Release 2.4 schedule"
        lanes={lanes}
        blocks={BLOCKS}
        formatValue={(v) => `W${Math.round(v / 10) + 1}`}
      />
      <div className="flex flex-wrap items-center gap-2">
        {[{ id: "all", label: "All lanes" }, ...LANES].map((lane) => {
          const active = laneFilter === lane.id
          return (
            <button
              key={lane.id}
              type="button"
              aria-pressed={active}
              onClick={() => setLaneFilter(lane.id)}
              className={
                active
                  ? "rounded-lg border border-border/35 bg-foreground px-2.5 py-1.5 text-xs font-normal text-background transition-colors duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  : "rounded-lg border border-border/35 bg-muted/50 px-2.5 py-1.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
              }
            >
              {lane.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export { SwimlaneChartExample }
export default SwimlaneChartExample
