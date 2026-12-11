import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import { BugIcon as Bug } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
export const errorRateBarVariants = cva(
  "flex w-full max-w-md flex-col gap-2.5 rounded-lg border border-border/35 bg-card px-3 py-2.5 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-2 text-xs",
        default: "",
        lg: "gap-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type ErrorRateBarVariantProps = VariantProps<typeof errorRateBarVariants>

const FILL_TONE = {
  brand: "bg-brand",
  foreground: "bg-foreground",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
  sky: "bg-rx-sky",
  violet: "bg-rx-violet",
  muted: "bg-muted-foreground/50",
} as const

type MeterTone = keyof typeof FILL_TONE


export interface ErrorRateBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Row title. */
  label?: string
  /** Error rate as a percentage (e.g. 0.42 for 0.42%). */
  rate: number
  /** SLO threshold in percent; the tick sits here. Defaults to 1. */
  threshold?: number
  /** Absolute error count, shown in the footer when provided. */
  errors?: number
  /** Absolute request count, shown in the footer when provided. */
  total?: number
}
function ErrorRateBar({
  label = "Error rate",
  rate,
  threshold = 1,
  errors,
  total,
  variant,
  size,
  className,
  ...props
}: ErrorRateBarProps & ErrorRateBarVariantProps) {
  const safeRate = Math.max(0, rate)
  const safeThreshold = Math.max(0.01, threshold)
  const fillTone: MeterTone = safeRate > safeThreshold ? "rose" : safeRate > safeThreshold * 0.75 ? "amber" : "brand"
  const fmt = (n: number) => n.toLocaleString("en-US")
  const meterMax = Math.max(safeThreshold * 4, safeRate, 0.01)
  const meterValue = safeRate
  const meterLabel = label
  const meterValueText = `${safeRate.toFixed(2)}% error rate, threshold ${safeThreshold.toFixed(2)}%${safeRate > safeThreshold ? ", over threshold" : ", within threshold"}`
  const tickPercent = (safeThreshold / meterMax) * 100

  return (
    <div
      data-slot="error-rate-bar"
      data-tone={fillTone}
      className={cn(errorRateBarVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Bug size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-sm whitespace-nowrap tabular-nums text-foreground">
          {safeRate.toFixed(2)}%
        </p>
      </div>
      <ProgressPrimitive.Root
        role="meter"
        value={meterValue}
        min={0}
        max={meterMax}
        aria-label={meterLabel}
        aria-valuetext={meterValueText}
        className="w-full"
      >
        <ProgressTrack className="h-2">
          <ProgressIndicator
            className={cn(
              FILL_TONE[fillTone],
              "duration-500 ease-[var(--ease-smooth)] transition-[width,background-color] motion-reduce:transition-none [&>span]:hidden",
            )}
          />
          {tickPercent !== undefined ? (
            <span
              aria-hidden
              className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-foreground/70"
              style={{ left: `${tickPercent}%` }}
            />
          ) : null}
        </ProgressTrack>
      </ProgressPrimitive.Root>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          THRESHOLD {safeThreshold.toFixed(2)}%
        </p>
        {errors !== undefined && total !== undefined ? (
          <p className="flex items-center gap-1.5 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
            <span
              aria-hidden
              data-tone-dot={fillTone}
              className={cn(
                "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                FILL_TONE[fillTone],
              )}
            />
            {fmt(errors)} ERRORS / {fmt(total)} REQUESTS
          </p>
        ) : safeRate > safeThreshold ? (
          <p className="flex items-center gap-1.5 text-xs font-normal whitespace-nowrap text-rx-rose">
            <span aria-hidden data-tone-dot={fillTone} className="size-1.5 shrink-0 rounded-full bg-rx-rose" />
            Over threshold
          </p>
        ) : (
          <p className="flex items-center gap-1.5 text-xs font-normal whitespace-nowrap text-muted-foreground">
            <span aria-hidden data-tone-dot={fillTone} className="size-1.5 shrink-0 rounded-full bg-brand" />
            Within threshold
          </p>
        )}
      </div>
    </div>
  )
}
export { ErrorRateBar }
