import { useState } from "react"

import { ScatterChart } from "@kumi/ui/scatter-chart"

const LATENCY = [
  { label: "Alpha", x: 12, y: 30 },
  { label: "Beta", x: 28, y: 18 },
  { label: "Gamma", x: 45, y: 52 },
  { label: "Delta", x: 61, y: 44 },
  { label: "Echo", x: 34, y: 66 },
]

const COST = [
  { label: "Alpha", x: 20, y: 48 },
  { label: "Beta", x: 36, y: 41 },
  { label: "Gamma", x: 52, y: 29 },
  { label: "Delta", x: 68, y: 22 },
  { label: "Echo", x: 44, y: 58 },
]

export default function ScatterChartDemo() {
  const [view, setView] = useState<"latency" | "cost">("latency")
  const data = view === "latency" ? LATENCY : COST

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center gap-1.5" role="group" aria-label="Dataset">
        {(["latency", "cost"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={view === key}
            onClick={() => setView(key)}
            className="rounded-lg border border-border/35 bg-card px-3 py-1.5 text-sm font-normal text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-border aria-pressed:bg-accent aria-pressed:text-foreground motion-reduce:transition-none"
          >
            {key === "latency" ? "Latency" : "Cost"}
          </button>
        ))}
      </div>
      <ScatterChart data={data} title={view === "latency" ? "Latency vs errors" : "Cost vs errors"} />
    </div>
  )
}
