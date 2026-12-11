import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import { ChartBarIcon as ChartBar } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
export const usageBarVariants = cva(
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

export type UsageBarVariantProps = VariantProps<typeof usageBarVariants>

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


export interface UsageBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Row title. */
  label?: string
  /** Amount used so far. */
  value: number
  /** Allowance (meter maximum). */
  max: number
  /** Unit shown after values, e.g. "requests". */
  unit?: string
  /** Percentage at which the bar turns amber. Defaults to 85. */
  warningAt?: number
  /** Optional caption under the bar; defaults to the remaining amount. */
  caption?: string
}
function UsageBar({
  label = "Usage",
  value,
  max,
  unit,
  warningAt = 85,
  caption,
  variant,
  size,
  className,
  ...props
}: UsageBarProps & UsageBarVariantProps) {
  const safeMax = Math.max(0, max)
  const clamped = Math.min(Math.max(0, value), safeMax)
  const percent = safeMax > 0 ? Math.round((clamped / safeMax) * 100) : 0
  const fillTone: MeterTone = percent >= 100 ? "rose" : percent >= warningAt ? "amber" : "brand"
  const statusWord = fillTone === "rose" ? "Limit reached" : fillTone === "amber" ? "Near limit" : "Within allowance"
  const remaining = Math.max(0, safeMax - clamped)
  const fmt = (n: number) => n.toLocaleString("en-US")
  /* Grow from zero once on mount (charts contract §4); reduced motion
     collapses the width tween to the final value. */
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    setMounted(true)
  }, [])
  const meterValue = mounted ? clamped : 0
  const meterMax = Math.max(safeMax, 1)
  const meterLabel = label
  const meterValueText = `${fmt(clamped)} of ${fmt(safeMax)}${unit ? ` ${unit}` : ""} used (${percent}%)`
  const tickPercent = Math.min(100, Math.max(0, warningAt))

  return (
    <div
      data-slot="usage-bar"
      data-tone={fillTone}
      className={cn(usageBarVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <ChartBar size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {fmt(clamped)}<span className="text-muted-foreground/60"> / </span>{fmt(safeMax)}
          {unit ? <span> {unit.toUpperCase()}</span> : null}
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
      <p className="text-xs font-normal text-muted-foreground">
        {caption ?? (
          <span className="font-dotmatrix tabular-nums">
            {fmt(remaining)} LEFT
          </span>
        )}
        <span className="font-dotmatrix tabular-nums"> · {percent}%</span>
        <span className="ml-1.5 inline-flex items-center gap-1.5 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", FILL_TONE[fillTone])} />
          {statusWord.toUpperCase()}
        </span>
      </p>
    </div>
  )
}
export { UsageBar }
