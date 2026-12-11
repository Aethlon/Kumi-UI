import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import {
  ZapIcon as Lightning,
  TrendDownIcon as TrendDown,
  TrendUpIcon as TrendUp,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
export const throughputBarVariants = cva(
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

export type ThroughputBarVariantProps = VariantProps<typeof throughputBarVariants>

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


export interface ThroughputBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Row title. */
  label?: string
  /** Current throughput, in `unit` per second. */
  value: number
  /** Peak / saturation capacity (meter maximum). */
  max: number
  /** Rate unit. Defaults to "req/s". */
  unit?: string
  /** Percent of `max` where the bar warns. Defaults to 80. */
  saturationAt?: number
  /** Change versus the previous period, in percent. */
  delta?: number
}
function ThroughputBar({
  label = "Throughput",
  value,
  max,
  unit = "req/s",
  saturationAt = 80,
  delta,
  variant,
  size,
  className,
  ...props
}: ThroughputBarProps & ThroughputBarVariantProps) {
  const safeMax = Math.max(0, max)
  const clamped = Math.min(Math.max(0, value), safeMax)
  const percent = safeMax > 0 ? Math.round((clamped / safeMax) * 100) : 0
  const fillTone: MeterTone = percent >= 100 ? "rose" : percent >= saturationAt ? "amber" : "brand"
  const statusWord = fillTone === "rose" ? "Saturated" : fillTone === "amber" ? "Near saturation" : "Within peak"
  const fmt = (n: number) => n.toLocaleString("en-US")
  /* Grow from zero once on mount (charts contract §4); the width tween is
     collapsed to the end state under reduced motion by choreography.css. */
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    setMounted(true)
  }, [])
  const meterValue = mounted ? clamped : 0
  const meterMax = Math.max(safeMax, 1)
  const meterLabel = label
  const meterValueText = `${fmt(Math.round(value))} ${unit} (${percent}% of ${fmt(safeMax)} peak)`
  const tickPercent = Math.min(100, Math.max(0, saturationAt))
  const TrendIcon = delta !== undefined && delta < 0 ? TrendDown : TrendUp

  return (
    <div
      data-slot="throughput-bar"
      data-tone={fillTone}
      className={cn(throughputBarVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Lightning size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-sm whitespace-nowrap text-foreground tabular-nums">
          {fmt(Math.round(value))}
          <span className="ml-1 text-xs text-muted-foreground">{unit}</span>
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
            className={cn(FILL_TONE[fillTone], "ease-[var(--ease-smooth)] motion-reduce:transition-none [&>span]:hidden")}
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
        {delta !== undefined ? (
          <p className="flex items-center gap-1 text-xs font-normal whitespace-nowrap text-muted-foreground">
            <TrendIcon size={13} weight="light" aria-hidden className={delta >= 0 ? "text-rx-emerald" : "text-muted-foreground"} />
            <span className="font-dotmatrix tabular-nums">
              {delta >= 0 ? "+" : ""}
              {delta}% VS PREVIOUS
            </span>
          </p>
        ) : (
          <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">{percent}% OF PEAK</p>
        )}
        <p className="flex items-center gap-1.5 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", FILL_TONE[fillTone])} />
          {statusWord.toUpperCase()} · SATURATION {saturationAt}%
        </p>
      </div>
    </div>
  )
}
export { ThroughputBar }
