import * as React from "react"

import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { Slider } from "../slider/slider"
import { dualRangeSliderVariants, type DualRangeSliderVariantProps } from "./dual-range-slider.variants"
import type { DualRangeSliderProps } from "./dual-range-slider.types"

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v))
}

function normalize([a, b]: [number, number], min: number, max: number): [number, number] {
  const lo = clamp(Math.min(a, b), min, max)
  const hi = clamp(Math.max(a, b), lo, max)
  return [lo, hi]
}

function DualRangeSlider({
  label = "Range",
  minLabel = "Minimum value",
  maxLabel = "Maximum value",
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: DualRangeSliderProps & DualRangeSliderVariantProps) {
  const generatedId = React.useId()
  const baseId = id ?? generatedId
  const [internal, setInternal] = React.useState<[number, number]>(() =>
    normalize(defaultValue ?? [min, max], min, max),
  )
  const current = normalize(value ?? internal, min, max)
  const [lo, hi] = current

  function emit(next: [number, number]) {
    if (disabled) return
    const normalized = normalize(next, min, max)
    if (value === undefined) setInternal(normalized)
    onValueChange?.(normalized)
  }

  function handleSlider(next: number | readonly number[]) {
    const a = Array.isArray(next) ? (next[0] ?? lo) : lo
    const b = Array.isArray(next) ? (next[1] ?? hi) : hi
    emit([a, b])
  }

  function handleNumber(which: "lo" | "hi", raw: string) {
    const parsed = Number(raw)
    if (!Number.isFinite(parsed) || raw === "") return
    if (which === "lo") emit([clamp(parsed, min, hi), hi])
    else emit([lo, clamp(parsed, lo, max)])
  }

  return (
    <div data-slot="dual-range-slider" className={cn(dualRangeSliderVariants({ variant, size }), className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span id={`${baseId}-label`} className="text-xs font-normal text-muted-foreground">{label}</span>
        <span aria-live="polite" className="inline-flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-sky" />
          {lo} – {hi}
        </span>
      </div>
      <Slider
        value={current}
        onValueChange={handleSlider}
        min={min}
        max={max}
        step={step}
        minStepsBetweenValues={0}
        disabled={disabled}
        aria-label={label}
        aria-labelledby={`${baseId}-label`}
        className="min-w-0"
      />
      <div className="flex items-center gap-2">
        <div className="grid min-w-0 flex-1 gap-1">
          <label htmlFor={`${baseId}-min`} className="text-xs font-normal text-muted-foreground">{minLabel}</label>
          <Input
            id={`${baseId}-min`}
            type="number" inputMode="numeric" min={min} max={hi} step={step}
            value={lo} disabled={disabled}
            onChange={(e) => handleNumber("lo", e.target.value)}
            className="min-h-11 w-full text-center font-dotmatrix sm:min-h-9"
          />
        </div>
        <span aria-hidden className="pt-5 font-dotmatrix text-xs text-muted-foreground">–</span>
        <div className="grid min-w-0 flex-1 gap-1">
          <label htmlFor={`${baseId}-max`} className="text-xs font-normal text-muted-foreground">{maxLabel}</label>
          <Input
            id={`${baseId}-max`}
            type="number" inputMode="numeric" min={lo} max={max} step={step}
            value={hi} disabled={disabled}
            onChange={(e) => handleNumber("hi", e.target.value)}
            className="min-h-11 w-full text-center font-dotmatrix sm:min-h-9"
          />
        </div>
      </div>
      <p className="sr-only">Use arrow keys on either slider thumb, or type values above.</p>
    </div>
  )
}

export { DualRangeSlider }
