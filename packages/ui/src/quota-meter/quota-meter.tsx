import * as React from "react"

import { cn } from "@kumi/utils"

import { quotaMeterSegmentVariants, quotaMeterVariants, type QuotaMeterVariantProps } from "./quota-meter.variants"
import type { QuotaMeterProps, QuotaMeterTone } from "./quota-meter.types"

const NUMBER_FORMATTER = new Intl.NumberFormat("en-US")

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function toSafeNonNegative(value: number) {
  return Number.isFinite(value) ? Math.max(0, value) : 0
}

function formatNumber(value: number) {
  return NUMBER_FORMATTER.format(value)
}

function deriveTone(ratio: number): QuotaMeterTone {
  if (ratio > 0.9) return "critical"
  if (ratio >= 0.7) return "warning"
  return "healthy"
}

function QuotaMeter({
  label = "Quota",
  used,
  limit,
  unit,
  segments = 48,
  className,
  variant,
  size,
  ...props
}: QuotaMeterProps & QuotaMeterVariantProps) {
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  const safeLimit = toSafeNonNegative(limit)
  const safeUsed = toSafeNonNegative(used)
  const clampedUsed = safeLimit > 0 ? Math.min(safeUsed, safeLimit) : 0
  const ratio = safeLimit > 0 ? safeUsed / safeLimit : 0
  const percent = Math.round(ratio * 100)
  const remaining = Math.max(0, safeLimit - safeUsed)
  const tone = deriveTone(ratio)
  const columnCount = Number.isFinite(segments) ? Math.max(1, Math.floor(segments)) : 48
  const filledCount = safeLimit > 0 ? Math.round(clamp(ratio, 0, 1) * columnCount) : 0
  const unitSuffix = unit ? ` ${unit}` : ""

  return (
    <div
      data-slot="quota-meter"
      className={cn(quotaMeterVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-4">
        <p className="min-w-0 font-normal text-foreground">{label}</p>
        <p className="shrink-0 font-dotmatrix text-sm font-normal text-muted-foreground tabular-nums">
          {`${percent}% · ${formatNumber(remaining)}${unitSuffix} left`}
        </p>
      </div>

      <div className="relative">
        <div
          role="meter"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={safeLimit}
          aria-valuenow={clampedUsed}
          aria-valuetext={`${percent}% used, ${formatNumber(safeUsed)} of ${formatNumber(safeLimit)}${unitSuffix}`}
          className="flex gap-[3px]"
        >
          {Array.from({ length: columnCount }, (_, index) => {
            const isFilled = index < filledCount
            return (
              <span
                key={index}
                aria-hidden
                data-filled={isFilled || undefined}
                className={cn(
                  quotaMeterSegmentVariants({ tone: isFilled ? tone : "track" }),
                  mounted ? "opacity-100" : "opacity-0",
                )}
                style={{ transitionDelay: mounted ? `${Math.min(index * 6, 360)}ms` : undefined }}
              />
            )
          })}
        </div>
        <span
          aria-hidden
          data-threshold="90"
          className="pointer-events-none absolute -top-[3px] h-[10px] w-px -translate-x-1/2 bg-foreground/35"
          style={{ left: "90%" }}
        />
      </div>

      <div className="flex items-baseline justify-between gap-4 text-sm">
        <p className="font-normal text-muted-foreground tabular-nums">
          {`${formatNumber(safeUsed)} / ${formatNumber(safeLimit)}${unitSuffix}`}
        </p>
        <p className="shrink-0 font-normal text-muted-foreground tabular-nums">
          {`${formatNumber(remaining)}${unitSuffix} remaining`}
        </p>
      </div>
    </div>
  )
}

export { QuotaMeter }
