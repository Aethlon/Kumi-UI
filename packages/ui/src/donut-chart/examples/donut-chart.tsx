import { useState } from "react"

import { DonutChart } from "@kumi/ui/donut-chart"

const RUNS = [
  { label: "Search", value: 50 },
  { label: "Draft", value: 30 },
  { label: "Review", value: 20 },
]

const TOKENS = [
  { label: "Input", value: 62 },
  { label: "Output", value: 28 },
  { label: "Cached", value: 10 },
]

export default function DonutChartDemo() {
  const [view, setView] = useState<"runs" | "tokens">("runs")
  const data = view === "runs" ? RUNS : TOKENS

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center gap-1.5" role="group" aria-label="Dataset">
        {(["runs", "tokens"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={view === key}
            onClick={() => setView(key)}
            className="rounded-lg border border-border/35 bg-card px-3 py-1.5 text-sm font-normal text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-border aria-pressed:bg-accent aria-pressed:text-foreground motion-reduce:transition-none"
          >
            {key === "runs" ? "Run share" : "Token share"}
          </button>
        ))}
      </div>
      <DonutChart data={data} title={view === "runs" ? "Run share" : "Token share"} />
    </div>
  )
}
