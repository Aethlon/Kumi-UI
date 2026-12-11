import * as React from "react"

import { cn } from "@kumi/utils"
import { Slider } from "../slider/slider"
import { guidanceSliderVariants, type GuidanceSliderVariantProps } from "./guidance-slider.variants"
import type { GuidanceSliderProps } from "./guidance-slider.types"

function bandFor(value: number): string {
  if (value < 3) return "Loose · creative drift"
  if (value < 8) return "Natural · balanced"
  if (value < 15) return "Literal · faithful"
  return "Rigid · insistent"
}

function GuidanceSlider({
  className,
  variant,
  size,
  value,
  defaultValue = 7.5,
  onValueChange,
  min = 0,
  max = 30,
  step = 0.5,
  disabled = false,
  label = "Guidance scale",
  lowLabel = "Low",
  highLabel = "High",
  ...props
}: GuidanceSliderProps & GuidanceSliderVariantProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal
  const clamped = Math.max(min, Math.min(max, current))
  const band = bandFor(clamped)

  function handle(next: number | readonly number[]) {
    const list = Array.isArray(next) ? next : [next]
    const nextValue = list[0] ?? clamped
    if (value === undefined) setInternal(nextValue)
    onValueChange?.(nextValue)
  }

  return (
    <div data-slot="guidance-slider" data-disabled={disabled || undefined} className={cn(guidanceSliderVariants({ variant, size }), disabled && "opacity-60", className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-normal text-foreground">{label}</span>
        <span aria-live="polite" className="font-dotmatrix text-sm text-foreground tabular-nums">{clamped.toFixed(1)}</span>
      </div>
      <Slider
        aria-label={label}
        value={[clamped]}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        onValueChange={handle}
      />
      <div className="flex items-center justify-between gap-2">
        <span className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">{lowLabel}</span>
        <span className="flex min-w-0 flex-1 items-center justify-center gap-1.5">
          <span
            aria-hidden
            className="size-1.5 shrink-0 rounded-full bg-brand transition-colors duration-150 ease-[var(--ease-snappy)]"
          />
          <span
            key={band}
            aria-live="polite"
            className="s02-pop-in min-w-0 truncate text-xs font-normal text-muted-foreground motion-reduce:animate-none"
          >
            {band}
          </span>
        </span>
        <span className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">{highLabel}</span>
      </div>
    </div>
  )
}

export { GuidanceSlider }
