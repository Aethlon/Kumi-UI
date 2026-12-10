import { useState } from "react"

import { ColumnChart } from "@kumi/ui/column-chart"

const TASKS = [
  { label: "Search", value: 128 },
  { label: "Summarise", value: 84 },
  { label: "Draft email", value: 52 },
  { label: "Code review", value: 96 },
]

const MODELS = [
  { label: "Ember 1.1", value: 214 },
  { label: "Ember lite", value: 67 },
  { label: "Haiku class", value: 112 },
]

export default function ColumnChartDemo() {
  const [view, setView] = useState<"tasks" | "models">("tasks")
  const data = view === "tasks" ? TASKS : MODELS

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center gap-1.5" role="group" aria-label="Dataset">
        {(["tasks", "models"] as const).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={view === key}
            onClick={() => setView(key)}
            className="rounded-lg border border-border/35 bg-card px-3 py-1.5 text-sm font-normal text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 aria-pressed:border-border aria-pressed:bg-accent aria-pressed:text-foreground motion-reduce:transition-none"
          >
            {key === "tasks" ? "By task" : "By model"}
          </button>
        ))}
      </div>
      <ColumnChart data={data} title="Tokens used (K)" />
    </div>
  )
}
