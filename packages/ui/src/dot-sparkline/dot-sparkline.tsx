import * as React from "react"

import { cn } from "@kumi/utils"

import {
  dotSparklineCellVariants,
  dotSparklineChartVariants,
  dotSparklineVariants,
  type DotSparklineVariantProps,
} from "./dot-sparkline.variants"
import type { DotSparklineProps } from "./dot-sparkline.types"

function defaultFormatValue(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

function DotSparkline({
  data,
  label,
  rows = 5,
  tone = "brand",
  showStats = true,
  formatValue = defaultFormatValue,
  className,
  variant,
  size,
  ...props
}: DotSparklineProps & DotSparklineVariantProps) {
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  if (!data?.length) return null

  const values = data.map((value) => (Number.isFinite(value) ? value : 0))
  const rowCount = Number.isFinite(rows) ? Math.max(1, Math.floor(rows)) : 5
  const scaleMax = Math.max(0, ...values)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const avg = values.reduce((sum, value) => sum + value, 0) / values.length

  const filledFor = (value: number) => {
    if (scaleMax <= 0 || value <= 0) return 0
    return Math.min(rowCount, Math.max(1, Math.round((value / scaleMax) * rowCount)))
  }

  const summary = `${label ? `${label}: ` : "Dot sparkline: "}min ${formatValue(min)}, avg ${formatValue(avg)}, max ${formatValue(max)}`

  return (
    <div data-slot="dot-sparkline" className={cn(dotSparklineVariants({ variant, size }), className)} {...props}>
      {label ? <p className="font-normal text-foreground">{label}</p> : null}

      <div role="img" aria-label={summary}>
        <div aria-hidden className={dotSparklineChartVariants({ size })}>
          {values.map((value, columnIndex) => {
            const isLast = columnIndex === values.length - 1
            const filled = filledFor(value)
            return (
              <div
                key={columnIndex}
                data-column={columnIndex}
                data-last={isLast || undefined}
                className={cn(
                  "flex flex-1 flex-col justify-end gap-[2px] transition-[opacity] duration-300 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  mounted ? "opacity-100" : "opacity-0",
                )}
                style={{
                  transitionDelay: mounted ? `${Math.min(columnIndex * 24, 360)}ms` : undefined,
                }}
              >
                {Array.from({ length: rowCount }, (_, rowIndex) => {
                  const isFilled = rowIndex >= rowCount - filled
                  const cellTone = !isFilled ? "track" : isLast ? "last" : tone
                  return (
                    <span
                      key={rowIndex}
                      data-filled={isFilled || undefined}
                      className={cn(
                        dotSparklineCellVariants({ tone: cellTone }),
                        isLast &&
                          isFilled &&
                          "motion-safe:animate-[s02-breathe_1.6s_ease-in-out_infinite]",
                      )}
                      style={
                        isLast && isFilled ? { animationDelay: `${rowIndex * 90}ms` } : undefined
                      }
                    />
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>

      {showStats ? (
        <div className="flex items-center justify-between gap-4 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          <span>min {formatValue(min)}</span>
          <span>avg {formatValue(avg)}</span>
          <span>max {formatValue(max)}</span>
        </div>
      ) : null}
    </div>
  )
}

export { DotSparkline }
