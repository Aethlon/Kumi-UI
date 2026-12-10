import { useState } from "react"

import { RadarChart } from "@kumi/ui/radar-chart"

const CURRENT = [
  { label: "Speed", value: 80 },
  { label: "Quality", value: 65 },
  { label: "Cost", value: 45 },
  { label: "Support", value: 90 },
  { label: "Docs", value: 55 },
]

const TARGET = [
  { label: "Speed", value: 85 },
  { label: "Quality", value: 80 },
  { label: "Cost", value: 60 },
  { label: "Support", value: 90 },
  { label: "Docs", value: 75 },
]

export default function RadarChartDemo() {
  const [view, setView] = useState<"current" | "target">("current")
  const data = view === "current" ? CURRENT : TARGET

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center gap-1.5" role="group" aria-label="Dataset">
        {(["current", "target"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={view === key}
            onClick={() => setView(key)}
            className="rounded-lg border border-border/35 bg-card px-3 py-1.5 text-sm font-normal text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-border aria-pressed:bg-accent aria-pressed:text-foreground motion-reduce:transition-none"
          >
            {key === "current" ? "Current" : "Target"}
          </button>
        ))}
      </div>
      <RadarChart data={data} title="Agent profile" max={100} />
    </div>
  )
}
