import * as React from "react"

import { ChartAxis } from "@kumi/ui/chart-axis"
import { Button } from "@kumi/ui/button"

export function ChartAxisExample() {
  const [orientation, setOrientation] = React.useState<"x" | "y">("x")
  const [tickCount, setTickCount] = React.useState(5)
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Axis controls">
        <Button type="button" size="sm" variant={orientation === "x" ? "secondary" : "ghost"} aria-pressed={orientation === "x"} onClick={() => setOrientation("x")}>
          X axis
        </Button>
        <Button type="button" size="sm" variant={orientation === "y" ? "secondary" : "ghost"} aria-pressed={orientation === "y"} onClick={() => setOrientation("y")}>
          Y axis
        </Button>
        <Button type="button" size="sm" variant="ghost" onClick={() => setTickCount((count) => (count >= 9 ? 3 : count + 2))}>
          Ticks {tickCount}
        </Button>
      </div>
      <div className="rounded-2xl border border-border/35 bg-card p-4 shadow-[var(--shadow-surface)]">
        {orientation === "x" ? (
          <ChartAxis orientation="x" min={0} max={100} tickCount={tickCount} formatValue={(value) => `${Math.round(value)}`} label="Runs per day axis" />
        ) : (
          <ChartAxis orientation="y" min={0} max={1000} tickCount={tickCount} formatValue={(value) => `${Math.round(value / 100) * 100}`} label="Runs axis" />
        )}
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        AXIS / {orientation.toUpperCase()} · TICKS {tickCount}
      </p>
    </div>
  )
}

export default ChartAxisExample
