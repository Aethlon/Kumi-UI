import { useEffect, useState } from "react"

import { cn } from "@kumi/utils"

import {
  thermometerFillVariants,
  thermometerScaleVariants,
  thermometerVariants,
  type ThermometerFillVariantProps,
  type ThermometerScaleVariantProps,
  type ThermometerVariantProps,
} from "./thermometer.variants"
import type { ThermometerProps } from "./thermometer.types"

function formatValue(value: number) {
  return Number.isInteger(value) ? String(value) : String(Math.round(value * 10) / 10)
}

function autoTone(percent: number): NonNullable<ThermometerFillVariantProps["tone"]> {
  if (percent >= 80) return "rose"
  if (percent >= 60) return "amber"
  if (percent >= 30) return "emerald"
  return "sky"
}

/* Printed word for the fill tone: colour is never the only signal (§7). */
const TONE_WORD: Record<NonNullable<ThermometerFillVariantProps["tone"]>, string> = {
  sky: "Cold",
  emerald: "Mild",
  brand: "Active",
  amber: "Warm",
  rose: "Hot",
  auto: "Mild",
}

function Thermometer({
  value,
  min = -10,
  max = 50,
  label = "Temperature",
  unit = "°C",
  ticks = 5,
  showValue = true,
  className,
  variant,
  size,
  tone = "auto",
  ...props
}: ThermometerProps &
  ThermometerVariantProps &
  ThermometerScaleVariantProps &
  ThermometerFillVariantProps) {
  const range = max - min
  const clamped = Math.min(max, Math.max(min, value))
  const percent = range > 0 ? ((clamped - min) / range) * 100 : 0
  const resolvedTone = tone === "auto" ? autoTone(percent) : (tone ?? "auto")
  /* Fill grows from empty once on mount (§4); reduced motion collapses
     the height tween to the final level. */
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])
  const tickCount = Math.max(0, Math.floor(ticks))
  const marks = Array.from({ length: tickCount + 1 }, (_, i) => i)

  return (
    <div
      data-slot="thermometer"
      data-tone={resolvedTone}
      role="meter"
      aria-valuenow={clamped}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-label={label}
      aria-valuetext={`${formatValue(clamped)}${unit}`}
      className={cn(thermometerVariants({ variant }), className)}
      {...props}
    >
      <div className={cn("flex items-stretch gap-2", thermometerScaleVariants({ size }))}>
        <div className="flex flex-col items-center">
          <div
            data-thermometer-tube
            className="flex w-3.5 flex-1 flex-col justify-end overflow-hidden rounded-full border border-border/35 bg-muted"
          >
            <div
              data-filled="true"
              className={cn(
                "w-full shrink-0 transition-[height] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                thermometerFillVariants({ tone: resolvedTone }),
              )}
              style={{ height: `${mounted ? percent : 0}%` }}
            />
          </div>
          <div
            aria-hidden
            className={cn(
              "-mt-1.5 size-8 shrink-0 rounded-full border border-border/35 shadow-[var(--shadow-surface)] transition-[background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
              thermometerFillVariants({ tone: resolvedTone }),
            )}
          />
        </div>
        <div aria-hidden className="flex flex-col items-start justify-between py-0.5">
          {marks.map((mark) => {
            const isEdge = mark === 0 || mark === tickCount
            return <span key={mark} className={cn("h-px bg-border", isEdge ? "w-3" : "w-2")} />
          })}
        </div>
      </div>
      <div className="flex flex-col gap-1 py-0.5">
        <p className="text-micro text-muted-foreground">{label}</p>
        {showValue ? (
          <p className="font-dotmatrix text-2xl text-foreground tabular-nums">
            {formatValue(clamped)}
            <span className="text-base text-muted-foreground">{unit}</span>
          </p>
        ) : null}
        <p className="flex items-center gap-1.5 font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase tabular-nums">
          <span
            aria-hidden
            className={cn(
              "size-1.5 shrink-0 rounded-full transition-[background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
              thermometerFillVariants({ tone: resolvedTone }),
            )}
          />
          {TONE_WORD[resolvedTone]}
        </p>
        <p className="mt-auto font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {formatValue(max)}
          {unit} max
        </p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {formatValue(min)}
          {unit} min
        </p>
      </div>
    </div>
  )
}

export { Thermometer }
