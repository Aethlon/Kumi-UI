import * as React from "react"

import { ChartLegend, type ChartLegendItem } from "@kumi/ui/chart-legend"

const SERIES: ChartLegendItem[] = [
  { id: "runs", label: "Runs", value: "12.4k", color: "var(--chart-1)" },
  { id: "errors", label: "Errors", value: "312", color: "var(--chart-5)" },
  { id: "retries", label: "Retries", value: "1.1k", color: "var(--chart-3)" },
]

const BARS: Record<string, number[]> = {
  runs: [62, 78, 70, 88, 82, 95],
  errors: [18, 12, 22, 10, 15, 9],
  retries: [30, 26, 34, 28, 31, 24],
}

export function ChartLegendExample() {
  const [hiddenIds, setHiddenIds] = React.useState<string[]>([])
  const visible = SERIES.filter((item) => !hiddenIds.includes(item.id))
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <ChartLegend items={SERIES} hiddenIds={hiddenIds} onVisibilityChange={setHiddenIds} />
      <div className="flex h-32 items-end gap-3 rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-surface)]" role="img" aria-label="Grouped bars for visible series">
        {visible.map((item) => (
          <div key={item.id} className="flex flex-1 items-end gap-1" aria-hidden="true">
            {BARS[item.id].map((value, index) => (
              <div
                key={index}
                className="flex-1 rounded-t-md transition-[height] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none"
                style={{ height: `${value}%`, backgroundColor: item.color }}
              />
            ))}
          </div>
        ))}
        {visible.length === 0 ? (
          <p className="w-full text-center font-dotmatrix text-xs text-muted-foreground">ALL SERIES HIDDEN</p>
        ) : null}
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        VISIBLE / {visible.length > 0 ? visible.map((item) => item.label.toUpperCase()).join(", ") : "NONE"}
      </p>
    </div>
  )
}

export default ChartLegendExample
