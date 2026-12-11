import * as React from "react"

import { cn } from "@kumi/utils"
import { Slider } from "../slider/slider"
import { stepsSliderVariants, type StepsSliderVariantProps } from "./steps-slider.variants"
import type { StepsSliderProps } from "./steps-slider.types"

function bandFor(value: number, min: number, max: number): string {
  const span = max - min
  const ratio = span > 0 ? (value - min) / span : 0
  if (ratio <= 0.15) return "Fast · rough draft"
  if (ratio <= 0.4) return "Balanced · everyday"
  if (ratio <= 0.7) return "Detailed · slower"
  return "Finest · slowest"
}

function bandSlugFor(value: number, min: number, max: number): string {
  const span = max - min
  const ratio = span > 0 ? (value - min) / span : 0
  if (ratio <= 0.15) return "fast"
  if (ratio <= 0.4) return "balanced"
  if (ratio <= 0.7) return "detailed"
  return "finest"
}

function StepsSlider({
  className,
  variant,
  size,
  value,
  defaultValue = 20,
  onValueChange,
  min = 1,
  max = 100,
  disabled = false,
  label = "Steps",
  ...props
}: StepsSliderProps & StepsSliderVariantProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal
  const clamped = Math.max(min, Math.min(max, current))

  function handle(next: number | readonly number[]) {
    const list = Array.isArray(next) ? next : [next]
    const nextValue = list[0] ?? clamped
    if (value === undefined) setInternal(nextValue)
    onValueChange?.(nextValue)
  }

  return (
    <div data-slot="steps-slider" data-band={bandSlugFor(clamped, min, max)} className={cn(stepsSliderVariants({ variant, size }), className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-normal text-foreground">{label}</span>
        <span aria-live="polite" className="font-dotmatrix text-sm text-foreground tabular-nums">{clamped}</span>
      </div>
      <Slider
        aria-label={label}
        value={[clamped]}
        min={min}
        max={max}
        step={1}
        disabled={disabled}
        onValueChange={handle}
      />
      <div className="flex items-center justify-between font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
        <span>{min}</span>
        <span aria-live="polite" className="text-center normal-case">{bandFor(clamped, min, max)}</span>
        <span>{max}</span>
      </div>
    </div>
  )
}

export { StepsSlider }
