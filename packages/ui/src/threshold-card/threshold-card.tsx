import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { CrosshairIcon as Crosshair } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"

export const thresholdCardVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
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

export type ThresholdCardVariantProps = VariantProps<typeof thresholdCardVariants>

export type ThresholdCardOperator = "above" | "below"
export type ThresholdCardState = "ok" | "warning" | "breached"

export interface ThresholdCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string
  value: number
  threshold: number
  unit?: string
  operator?: ThresholdCardOperator
  decimals?: number
  /** Explicit scale. Derived around value/threshold when omitted. */
  scaleMin?: number
  scaleMax?: number
  state?: ThresholdCardState
}

const STATE_LABEL: Record<ThresholdCardState, string> = {
  ok: "WITHIN LIMIT",
  warning: "NEAR LIMIT",
  breached: "BREACHED",
}

const STATE_CLASS: Record<ThresholdCardState, string> = {
  ok: "text-rx-emerald",
  warning: "text-rx-amber",
  breached: "text-rx-rose",
}

const FILL_CLASS: Record<ThresholdCardState, string> = {
  ok: "bg-brand",
  warning: "bg-rx-amber",
  breached: "bg-rx-rose",
}

function deriveState(
  value: number,
  threshold: number,
  operator: ThresholdCardOperator,
): ThresholdCardState {
  const band = Math.abs(threshold) * 0.1
  if (operator === "above") {
    if (value >= threshold) return "breached"
    if (band > 0 && value >= threshold - band) return "warning"
    return "ok"
  }
  if (value <= threshold) return "breached"
  if (band > 0 && value <= threshold + band) return "warning"
  return "ok"
}

function ThresholdCard({
  label = "p95 latency limit",
  value,
  threshold,
  unit,
  operator = "above",
  decimals = 0,
  scaleMin,
  scaleMax,
  state,
  variant,
  size,
  className,
  ...props
}: ThresholdCardProps & ThresholdCardVariantProps) {
  const resolved: ThresholdCardState = state ?? deriveState(value, threshold, operator)
  const pad = Math.max(Math.abs(threshold) * 0.4, Math.abs(value) * 0.1, 1)
  const min = scaleMin ?? Math.min(value, threshold) - pad
  const max = scaleMax ?? Math.max(value, threshold) + pad
  const span = max - min || 1
  const thresholdPct = Math.min(100, Math.max(0, ((threshold - min) / span) * 100))
  const clampedValue = Math.min(max, Math.max(min, value))
  const distance = Math.abs(value - threshold)
  const formattedValue = value.toFixed(decimals)
  const formattedThreshold = threshold.toFixed(decimals)

  return (
    <div
      data-slot="threshold-card"
      data-tone={resolved}
      className={cn(thresholdCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Crosshair size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        <Badge
          key={resolved}
          variant="outline"
          className={cn(
            "shrink-0 font-dotmatrix transition-colors duration-200 ease-[var(--ease-snappy)] motion-safe:animate-[s02-pop-in_200ms_var(--ease-snappy)] motion-reduce:transition-none motion-reduce:animate-none",
            STATE_CLASS[resolved],
          )}
        >
          {STATE_LABEL[resolved]}
        </Badge>
      </div>

      <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
        <p
          key={formattedValue}
          className="font-dotmatrix text-2xl tabular-nums text-foreground motion-safe:animate-[s02-pop-in_200ms_var(--ease-smooth)] motion-reduce:animate-none"
        >
          {formattedValue}
          {unit ? <span className="text-base text-muted-foreground"> {unit}</span> : null}
        </p>
        <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          LIMIT {formattedThreshold}
          {unit ? ` ${unit.toUpperCase()}` : ""}
        </p>
      </div>

      <ProgressPrimitive.Root
        role="meter"
        value={clampedValue}
        min={min}
        max={max}
        aria-label={label}
        aria-valuetext={`${formattedValue}${unit ?? ""} against a limit of ${formattedThreshold}${unit ?? ""}, ${STATE_LABEL[resolved].toLowerCase()}`}
        className="w-full"
      >
        <ProgressTrack className="h-2">
          <ProgressIndicator
            className={cn(
              FILL_CLASS[resolved],
              "duration-[400ms] motion-reduce:transition-none [&>span]:hidden",
            )}
          />
          <span
            aria-hidden
            className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-foreground/80 transition-[left] duration-[400ms] ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{ left: `${thresholdPct}%` }}
          />
        </ProgressTrack>
      </ProgressPrimitive.Root>

      <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {operator === "above" ? "ALERT ABOVE LIMIT" : "ALERT BELOW LIMIT"}
        </p>
        <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {distance.toFixed(decimals)}
          {unit ? ` ${unit.toUpperCase()}` : ""} FROM LIMIT
        </p>
      </div>
    </div>
  )
}

export { ThresholdCard }
