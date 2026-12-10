import * as React from "react"

import { ChartHeader } from "@kumi/ui/chart-header"
import { Button } from "@kumi/ui/button"

const RANGES = {
  "7D": { insight: "Runs up 12% week over week", tone: "up" as const, meta: "UPDATED 08:42 · LAST 7D" },
  "30D": { insight: "Runs up 4% against plan", tone: "up" as const, meta: "UPDATED 08:42 · LAST 30D" },
  "90D": { insight: "Runs flat after the March dip", tone: "flat" as const, meta: "UPDATED 08:42 · LAST 90D" },
} as const

type Range = keyof typeof RANGES

export function ChartHeaderExample() {
  const [range, setRange] = React.useState<Range>("7D")
  const current = RANGES[range]
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <ChartHeader
        title="Agent runs"
        insight={current.insight}
        insightTone={current.tone}
        meta={current.meta}
        badgeLabel="LIVE"
        actions={
          <>
            {(Object.keys(RANGES) as Range[]).map((option) => (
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
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        RANGE / {range}
      </p>
    </div>
  )
}

export default ChartHeaderExample
