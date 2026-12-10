import * as React from "react"

import { ChartCard } from "@kumi/ui/chart-card"
import { Button } from "@kumi/ui/button"

const SERIES = {
  "7D": [42, 58, 51, 66, 61, 74, 69],
  "30D": [38, 44, 52, 47, 59, 64, 57, 70, 66, 73],
} as const

type Range = keyof typeof SERIES

export function ChartCardExample() {
  const [range, setRange] = React.useState<Range>("7D")
  const data = SERIES[range]
  const max = Math.max(...data)
  return (
    <ChartCard
      title="Weekly runs"
      description="Agent runs completed per day"
      meta={range === "7D" ? "LAST 7D" : "LAST 30D"}
      actions={
        <>
          {(Object.keys(SERIES) as Range[]).map((option) => (
            <Button
              key={option}
              type="button"
              size="xs"
              variant={range === option ? "secondary" : "ghost"}
              aria-pressed={range === option}
              onClick={() => setRange(option)}
            >
              {option}
            </Button>
          ))}
        </>
      }
      footer={
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          RANGE / {range} · POINTS {data.length} · PEAK {max}
        </p>
      }
    >
      <div className="flex h-32 items-end gap-1.5" role="img" aria-label={`Bar chart of ${range} runs, peak ${max}`}>
        {data.map((value, index) => (
          <div
            key={`${range}-${index}`}
            className="flex-1 rounded-t-md bg-brand/70 transition-[height] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{ height: `${(value / max) * 100}%` }}
          />
        ))}
      </div>
    </ChartCard>
  )
}

export default ChartCardExample
