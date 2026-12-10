import { useState } from "react"

import { ChartBrush } from "@kumi/ui/chart-brush"

const DATA = [3, 6, 4, 8, 5, 9, 7, 11, 8, 12, 9, 10, 13, 11, 14, 10, 12, 15, 11, 13, 16, 12, 14, 17, 13, 15, 12, 16, 18, 14]

export default function ChartBrushDemo() {
  const [brush, setBrush] = useState<[number, number]>([4, 17])
  const selected = DATA.slice(brush[0], brush[1] + 1)
  const total = selected.reduce((sum, value) => sum + value, 0)

  return (
    <div className="grid w-full max-w-md gap-3">
      <ChartBrush
        data={DATA}
        label="Runs per hour"
        brush={brush}
        onBrushChange={(next) => setBrush(next)}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {`SELECTED ${selected.length} PTS · SUM ${total} · AVG ${(total / Math.max(1, selected.length)).toFixed(1)}`}
      </p>
    </div>
  )
}
