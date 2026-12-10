import { useState } from "react"

import { LineChart } from "@kumi/ui/line-chart"

const MONTHS = [
  { label: "Jan", value: 12 },
  { label: "Feb", value: 19 },
  { label: "Mar", value: 15 },
  { label: "Apr", value: 26 },
  { label: "May", value: 22 },
  { label: "Jun", value: 31 },
]

const WEEKS = [
  { label: "W1", value: 44 },
  { label: "W2", value: 38 },
  { label: "W3", value: 51 },
  { label: "W4", value: 47 },
]

export default function LineChartDemo() {
  const [view, setView] = useState<"months" | "weeks">("months")
  const data = view === "months" ? MONTHS : WEEKS

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center gap-1.5" role="group" aria-label="Dataset">
        {(["months", "weeks"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={view === key}
            onClick={() => setView(key)}
            className="rounded-lg border border-border/35 bg-card px-3 py-1.5 text-sm font-normal text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-border aria-pressed:bg-accent aria-pressed:text-foreground motion-reduce:transition-none"
          >
            {key === "months" ? "Monthly" : "Weekly"}
          </button>
        ))}
      </div>
      <LineChart data={data} title="Agent runs" />
    </div>
  )
}
