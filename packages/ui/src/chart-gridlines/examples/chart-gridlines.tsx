import * as React from "react"

import { ChartGridlines, type ChartGridlinesOrientation } from "@kumi/ui/chart-gridlines"
import { Button } from "@kumi/ui/button"

const ORIENTATIONS: ChartGridlinesOrientation[] = ["horizontal", "vertical", "both"]

export function ChartGridlinesExample() {
  const [orientation, setOrientation] = React.useState<ChartGridlinesOrientation>("horizontal")
  const [count, setCount] = React.useState(4)
  const [dashed, setDashed] = React.useState(false)
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Gridline controls">
        {ORIENTATIONS.map((option) => (
          <Button
            key={option}
            type="button"
            size="sm"
            variant={orientation === option ? "secondary" : "ghost"}
            aria-pressed={orientation === option}
            onClick={() => setOrientation(option)}
          >
            {option}
          </Button>
        ))}
        <Button type="button" size="sm" variant="ghost" onClick={() => setCount((value) => (value >= 8 ? 2 : value + 2))}>
          Lines {count}
        </Button>
        <Button type="button" size="sm" variant="ghost" aria-pressed={dashed} onClick={() => setDashed((value) => !value)}>
          {dashed ? "Dashed" : "Solid"}
        </Button>
      </div>
      <div className="relative h-44 overflow-hidden rounded-xl border border-border/35 bg-card shadow-[var(--shadow-surface)]">
        <ChartGridlines
          orientation={orientation}
          count={count}
          variant={dashed ? "dashed" : "solid"}
          labels={orientation === "horizontal" ? ["800", "600", "400", "200", "100", "75", "50", "25"].slice(0, count) : undefined}
          className="absolute inset-0"
        />
        <div className="absolute inset-x-4 bottom-4 flex h-24 items-end gap-2" aria-hidden="true">
          {[55, 78, 64, 90, 72].map((value, index) => (
            <div key={index} className="flex-1 rounded-t-md bg-brand/60" style={{ height: `${value}%` }} />
          ))}
        </div>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        GRID / {orientation.toUpperCase()} · {count} LINES · {dashed ? "DASHED" : "SOLID"}
      </p>
    </div>
  )
}

export default ChartGridlinesExample
