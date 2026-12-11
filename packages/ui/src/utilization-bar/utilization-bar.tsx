import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import { PercentIcon as Percent } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
export const utilizationBarVariants = cva(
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

export type UtilizationBarVariantProps = VariantProps<typeof utilizationBarVariants>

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


export interface UtilizationBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Row title. */
  label?: string
  /** Utilization percentage, 0-100. */
  value: number
  /** Start of the healthy band, in percent. Defaults to 50. */
  optimalLow?: number
  /** End of the healthy band, in percent. Defaults to 85. */
  optimalHigh?: number
}
function UtilizationBar({
  label = "Utilization",
  value,
  optimalLow = 50,
  optimalHigh = 85,
  variant,
  size,
  className,
  ...props
}: UtilizationBarProps & UtilizationBarVariantProps) {
  const clamped = Math.min(100, Math.max(0, value))
  const low = Math.min(100, Math.max(0, optimalLow))
  const high = Math.min(100, Math.max(low, optimalHigh))
  const fillTone: MeterTone = clamped >= 97 ? "rose" : clamped > high ? "amber" : "brand"
  const status = clamped > high ? "Above optimal" : clamped < low ? "Below optimal" : "In optimal band"
  /* Grow from zero once on mount (charts contract §4); reduced motion
     collapses the width tween to the final value. */
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    setMounted(true)
  }, [])
  const meterValue = mounted ? clamped : 0
  const meterMax = 100
  const meterLabel = label
  const meterValueText = `${Math.round(clamped)}% utilized (${status.toLowerCase()})`
  const tickPercent = high

  return (
    <div
      data-slot="utilization-bar"
      data-tone={fillTone}
      className={cn(utilizationBarVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Percent size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-sm whitespace-nowrap text-foreground tabular-nums">
          {Math.round(clamped)}%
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
        <ProgressTrack className="h-2.5">
          <span
            aria-hidden
            className="absolute inset-y-0 bg-rx-emerald/10"
            style={{ left: `${low}%`, width: `${high - low}%` }}
          />
          <ProgressIndicator
            className={cn(FILL_TONE[fillTone], "relative ease-[var(--ease-smooth)] motion-reduce:transition-none [&>span]:hidden")}
          />
          <span
            aria-hidden
            className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-foreground/70"
            style={{ left: `${tickPercent}%` }}
          />
        </ProgressTrack>
      </ProgressPrimitive.Root>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          OPTIMAL {low}–{high}%
        </p>
        <p className="text-xs font-normal whitespace-nowrap text-muted-foreground">{status}</p>
      </div>
    </div>
  )
}
export { UtilizationBar }
