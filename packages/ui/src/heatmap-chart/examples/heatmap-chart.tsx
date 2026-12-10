import { useState } from "react"

import { HeatmapChart } from "@kumi/ui/heatmap-chart"

const RUNS = [
  { label: "Mon", values: [3, 7, 12, 5] },
  { label: "Tue", values: [9, 4, 6, 14] },
  { label: "Wed", values: [2, 11, 8, 6] },
  { label: "Thu", values: [6, 5, 15, 9] },
]

const ERRORS = [
  { label: "Mon", values: [0, 1, 2, 0] },
  { label: "Tue", values: [1, 0, 3, 2] },
  { label: "Wed", values: [0, 2, 1, 0] },
  { label: "Thu", values: [2, 1, 4, 1] },
]

const COLUMNS = ["00:00", "06:00", "12:00", "18:00"]

export default function HeatmapChartDemo() {
  const [view, setView] = useState<"runs" | "errors">("runs")
  const rows = view === "runs" ? RUNS : ERRORS

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center gap-1.5" role="group" aria-label="Dataset">
        {(["runs", "errors"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={view === key}
            onClick={() => setView(key)}
            className="rounded-lg border border-border/35 bg-card px-3 py-1.5 text-sm font-normal text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-border aria-pressed:bg-accent aria-pressed:text-foreground motion-reduce:transition-none"
          >
            {key === "runs" ? "Runs" : "Errors"}
          </button>
        ))}
      </div>
      <HeatmapChart
        rows={rows}
        columns={COLUMNS}
        title={view === "runs" ? "Runs by hour" : "Errors by hour"}
      />
    </div>
  )
}
