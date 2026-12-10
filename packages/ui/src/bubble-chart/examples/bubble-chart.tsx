import { useState } from "react"

import { BubbleChart } from "@kumi/ui/bubble-chart"

const REACH = [
  { label: "Alpha", x: 12, y: 30, size: 40 },
  { label: "Beta", x: 28, y: 18, size: 90 },
  { label: "Gamma", x: 45, y: 52, size: 65 },
  { label: "Delta", x: 61, y: 44, size: 120 },
]

const BUDGET = [
  { label: "Alpha", x: 20, y: 48, size: 70 },
  { label: "Beta", x: 36, y: 41, size: 55 },
  { label: "Gamma", x: 52, y: 29, size: 110 },
  { label: "Delta", x: 68, y: 22, size: 85 },
]

export default function BubbleChartDemo() {
  const [view, setView] = useState<"reach" | "budget">("reach")
  const data = view === "reach" ? REACH : BUDGET

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center gap-1.5" role="group" aria-label="Dataset">
        {(["reach", "budget"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={view === key}
            onClick={() => setView(key)}
            className="rounded-lg border border-border/35 bg-card px-3 py-1.5 text-sm font-normal text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-border aria-pressed:bg-accent aria-pressed:text-foreground motion-reduce:transition-none"
          >
            {key === "reach" ? "Reach" : "Budget"}
          </button>
        ))}
      </div>
      <BubbleChart data={data} title={view === "reach" ? "Reach vs cost" : "Budget vs cost"} />
    </div>
  )
}
