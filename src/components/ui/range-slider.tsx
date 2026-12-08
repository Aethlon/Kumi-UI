import * as React from "react"

import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

function RangeSlider({
  value,
  defaultValue = [20, 80],
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  className,
}: {
  value?: [number, number]
  defaultValue?: [number, number]
  onValueChange?: (value: [number, number]) => void
  min?: number
  max?: number
  step?: number
  label?: string
  className?: string
}) {
  const [internal, setInternal] = React.useState<[number, number]>(defaultValue)
  const current = value ?? internal
  const [lo, hi] = current

  function handle(next: number | readonly number[]) {
    const values = Array.isArray(next) ? [...next] : [current[0], current[1]]
    const sorted = values.sort((a, b) => a - b) as [number, number]
    if (value === undefined) setInternal(sorted)
    onValueChange?.(sorted)
  }

  return (
    <div data-slot="range-slider" className={cn("grid w-full max-w-sm gap-3", className)}>
      {label ? (
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-normal text-foreground">{label}</span>
          <span className="font-dotmatrix text-xs text-muted-foreground">
            {lo} — {hi}
          </span>
        </div>
      ) : null}
      <Slider
        value={current}
        onValueChange={handle}
        min={min}
        max={max}
        step={step}
        aria-label={label ?? "Range"}
      />
    </div>
  )
}

export { RangeSlider }
