import * as React from "react"

import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { Slider } from "../slider/slider"
import { rangeInputVariants, type RangeInputVariantProps } from "./range-input.variants"
import type { RangeInputProps } from "./range-input.types"

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v))
}

function RangeInput({
  label = "Value",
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
}: RangeInputProps & RangeInputVariantProps) {
  const generatedId = React.useId()
  const inputId = id ?? generatedId
  const [internal, setInternal] = React.useState(clamp(defaultValue ?? min, min, max))
  const current = clamp(value ?? internal, min, max)
  const [draft, setDraft] = React.useState<string | null>(null)

  function emit(next: number) {
    if (disabled) return
    const clamped = clamp(next, min, max)
    if (value === undefined) setInternal(clamped)
    onValueChange?.(clamped)
  }

  function handleSlider(next: number | readonly number[]) {
    const v = Array.isArray(next) ? next[0] : (next as number)
    if (typeof v === "number") emit(v)
    setDraft(null)
  }

  return (
    <div data-slot="range-input" className={cn(rangeInputVariants({ variant, size }), className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={inputId} className="text-xs font-normal text-muted-foreground">{label}</label>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          {current} <span className="text-muted-foreground/60">/ {max}</span>
        </span>
      </div>
      <div className="flex items-center gap-3">
        <Slider
          value={[current]}
          onValueChange={handleSlider}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          aria-label={`${label} slider`}
          className="min-w-0 flex-1"
        />
        <Input
          id={inputId}
          type="number" inputMode="numeric"
          min={min} max={max} step={step}
          value={draft ?? current}
          disabled={disabled}
          onChange={(e) => {
            setDraft(e.target.value)
            const parsed = Number(e.target.value)
            if (Number.isFinite(parsed) && e.target.value !== "") emit(parsed)
          }}
          onBlur={() => setDraft(null)}
          className="w-20 shrink-0 text-center font-dotmatrix"
        />
      </div>
    </div>
  )
}

export { RangeInput }
