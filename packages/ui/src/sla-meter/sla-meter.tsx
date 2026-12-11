import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import { TargetIcon as Target } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
export const slaMeterVariants = cva(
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

export type SlaMeterVariantProps = VariantProps<typeof slaMeterVariants>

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


export interface SlaMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card title. */
  label?: string
  /** Measured uptime over the window, as a percentage (e.g. 99.95). */
  value: number
  /** Contracted uptime target in percent. Defaults to 99.9. */
  target?: number
  /** Window caption, e.g. "LAST 30 DAYS". */
  windowLabel?: string
  /** Minutes outside the SLA in the window, shown when provided. */
  breachMinutes?: number
}
function SlaMeter({
  label = "SLA attainment",
  value,
  target = 99.9,
  windowLabel,
  breachMinutes,
  variant,
  size,
  className,
  ...props
}: SlaMeterProps & SlaMeterVariantProps) {
  const clamped = Math.min(100, Math.max(0, value))
  const safeTarget = Math.min(100, Math.max(0, target))
  const meeting = clamped >= safeTarget
  const fillTone: MeterTone = meeting ? "brand" : clamped >= safeTarget - 0.05 ? "amber" : "rose"
  const meterValue = clamped
  const meterMax = 100
  const meterLabel = label
  const meterValueText = `${clamped.toFixed(2)}% uptime against a ${safeTarget.toFixed(2)}% target, ${meeting ? "meeting SLA" : "below SLA"}`
  const tickPercent = safeTarget

  return (
    <div
      data-slot="sla-meter"
      data-tone={fillTone}
      data-meeting={meeting || undefined}
      data-target={safeTarget}
      className={cn(slaMeterVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Target size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        {windowLabel ? (
          <p className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground">{windowLabel}</p>
        ) : null}
      </div>
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
        <p className="font-dotmatrix text-2xl tabular-nums text-foreground">
          {clamped.toFixed(2)}
          <span className="text-base text-muted-foreground">%</span>
        </p>
        <p className="inline-flex items-center gap-1.5 text-xs font-normal whitespace-nowrap text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none">
          <span
            aria-hidden
            data-status-dot
            className={cn("size-1.5 shrink-0 rounded-full", meeting ? "bg-brand" : "bg-rx-rose")}
          />
          {meeting ? "Meeting SLA" : "Below SLA"}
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
              "transition-[background-color,width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none [&>span]:hidden",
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
          TARGET {safeTarget.toFixed(2)}%
        </p>
        {breachMinutes !== undefined ? (
          <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
            {Math.round(Math.max(0, breachMinutes))} MIN BREACH
          </p>
        ) : null}
      </div>
    </div>
  )
}
export { SlaMeter }
