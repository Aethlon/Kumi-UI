import * as React from "react"

import { ChartTooltip } from "@kumi/ui/chart-tooltip"
import { Button } from "@kumi/ui/button"

const POINTS = [
  { label: "Mon 09", entries: [{ label: "Runs", value: "1,284", color: "var(--chart-1)" }, { label: "Errors", value: "42", color: "var(--chart-5)" }] },
  { label: "Tue 09", entries: [{ label: "Runs", value: "1,512", color: "var(--chart-1)" }, { label: "Errors", value: "31", color: "var(--chart-5)" }] },
  { label: "Wed 09", entries: [{ label: "Runs", value: "998", color: "var(--chart-1)" }, { label: "Errors", value: "67", color: "var(--chart-5)" }] },
] as const

export function ChartTooltipExample() {
  const [index, setIndex] = React.useState(1)
  const point = POINTS[index]
  const numericTotal = point.entries.reduce((sum, entry) => sum + Number(entry.value.replaceAll(",", "")), 0)
  return (
    <div className="flex w-full max-w-xl flex-col items-start gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Chart point">
        {POINTS.map((option, optionIndex) => (
          <Button
            key={option.label}
            type="button"
            size="sm"
            variant={index === optionIndex ? "secondary" : "ghost"}
            aria-pressed={index === optionIndex}
            onClick={() => setIndex(optionIndex)}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <ChartTooltip label={point.label} entries={[...point.entries]} total={numericTotal.toLocaleString()} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        POINT / {point.label.toUpperCase()}
      </p>
    </div>
  )
}

export default ChartTooltipExample
