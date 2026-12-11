"use client"

import * as React from "react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Slider } from "../slider/slider"
import { rangeBarVariants, type RangeBarVariantProps } from "./range-bar.variants"
import type { RangeBarProps } from "./range-bar.types"

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function normalize(
  pair: [number, number],
  min: number,
  max: number,
): [number, number] {
  const lower = clamp(Math.min(pair[0], pair[1]), min, max)
  const upper = clamp(Math.max(pair[0], pair[1]), min, max)
  return [lower, upper]
}

/*
 * Range bar - a two-handle min/max slider. The filled span between handles is
 * the selection; both handle values and the span width are always rendered as
 * text readouts so the range never depends on thumb position alone. Optional
 * marks annotate fixed positions (budget bands, thresholds) under the track.
 */
function RangeBar({
  className,
  variant,
  size,
  label = "Range",
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  marks = [],
  formatValue = (v) => `${v}`,
  disabled = false,
  ...props
}: RangeBarProps & RangeBarVariantProps) {
  const span = Math.max(max - min, 1)
  const [internal, setInternal] = React.useState<[number, number]>(() =>
    normalize(defaultValue ?? [min, max], min, max),
  )
  const controlled = value !== undefined
  const [lower, upper] = normalize(controlled ? value : internal, min, max)
  const widthPct = ((upper - lower) / span) * 100

  const commit = (next: [number, number]) => {
    const pair = normalize(next, min, max)
    if (!controlled) setInternal(pair)
    onValueChange?.(pair)
  }

  return (
    <div
      data-slot="range-bar"
      data-span-pct={Math.round(widthPct)}
      data-disabled={disabled || undefined}
      aria-disabled={disabled || undefined}
      className={cn(
        rangeBarVariants({ variant, size }),
        "transition-opacity duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
        disabled && "opacity-60",
        className,
      )}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <span className="text-sm font-normal text-foreground">{label}</span>
        <span className="flex items-center gap-2">
          <Badge variant="outline" className="h-5 rounded-full px-2 py-0">
            <span className="font-dotmatrix text-[0.65rem] leading-none tabular-nums">
              {formatValue(lower)} - {formatValue(upper)}
            </span>
          </Badge>
          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {Math.round(widthPct)}% of range
          </span>
        </span>
      </div>

      <Slider
        aria-label={label}
        value={[lower, upper]}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        onValueChange={(next) => {
          const pair = Array.isArray(next) ? next : [next, next]
          commit([pair[0] ?? min, pair[1] ?? max])
        }}
      />

      <div aria-hidden className="relative h-6 min-w-0">
        <span className="absolute top-0 left-0 font-dotmatrix text-[0.6rem] text-muted-foreground uppercase tabular-nums">
          {formatValue(min)}
        </span>
        <span className="absolute top-0 right-0 font-dotmatrix text-[0.6rem] text-muted-foreground uppercase tabular-nums">
          {formatValue(max)}
        </span>
        {marks.map((mark) => {
          const left = ((clamp(mark.value, min, max) - min) / span) * 100
          return (
            <span
              key={`${mark.value}-${mark.label}`}
              className="absolute top-0"
              style={{ left: `${left}%` }}
            >
              <span className="block size-1.5 -translate-x-1/2 rounded-full bg-brand" />
              <span className="mt-1 block -translate-x-1/2 font-dotmatrix text-[0.6rem] whitespace-nowrap text-muted-foreground uppercase">
                {mark.label}
              </span>
            </span>
          )
        })}
      </div>

      <span className="sr-only" role="status">
        {`${label}: ${formatValue(lower)} to ${formatValue(upper)}, ${Math.round(widthPct)} percent of range`}
      </span>
    </div>
  )
}

export { RangeBar }
