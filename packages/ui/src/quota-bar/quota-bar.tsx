import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import { GaugeIcon as Gauge } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
export const quotaBarVariants = cva(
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

export type QuotaBarVariantProps = VariantProps<typeof quotaBarVariants>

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


export interface QuotaBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Row title. */
  label?: string
  /** Units consumed in the current window. */
  used: number
  /** Hard quota for the window (meter maximum). */
  quota: number
  /** Reset caption, e.g. "Resets 1 Mar". */
  resetLabel?: string
  /** Percentage at which the bar turns amber. Defaults to 90. */
  warningAt?: number
}
function QuotaBar({
  label = "Quota",
  used,
  quota,
  resetLabel,
  warningAt = 90,
  variant,
  size,
  className,
  ...props
}: QuotaBarProps & QuotaBarVariantProps) {
  const safeQuota = Math.max(0, quota)
  const clamped = Math.min(Math.max(0, used), safeQuota)
  const percent = safeQuota > 0 ? Math.round((clamped / safeQuota) * 100) : 0
  const fillTone: MeterTone = percent >= 100 ? "rose" : percent >= warningAt ? "amber" : "brand"
  /* Printed word for the fill tone, so colour is never the only signal. */
  const toneWord = percent >= 100 ? "Limit reached" : percent >= warningAt ? "Warning" : "Within quota"
  const remaining = Math.max(0, safeQuota - used)
  const fmt = (n: number) => n.toLocaleString("en-US")
  const meterValue = clamped
  const meterMax = Math.max(safeQuota, 1)
  const meterLabel = label
  const meterValueText = `${fmt(used)} of ${fmt(safeQuota)} quota used (${percent}%)`
  const tickPercent = Math.min(100, Math.max(0, warningAt))

  return (
    <div
      data-slot="quota-bar"
      data-tone={fillTone}
      className={cn(quotaBarVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Gauge size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        <p className="flex shrink-0 flex-wrap items-baseline gap-x-1.5 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          <span>{percent}% USED</span>
          <span aria-hidden className="text-muted-foreground/60">·</span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden
              className={cn(
                "size-1.5 shrink-0 rounded-full",
                fillTone === "rose" && "bg-rx-rose",
                fillTone === "amber" && "bg-rx-amber",
                fillTone === "brand" && "bg-brand",
              )}
            />
            {toneWord.toUpperCase()}
          </span>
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
            className={cn(FILL_TONE[fillTone], "motion-reduce:transition-none [&>span]:hidden")}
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
          {fmt(remaining)} LEFT
        </p>
        {resetLabel ? (
          <p className="text-xs font-normal whitespace-nowrap text-muted-foreground">{resetLabel}</p>
        ) : null}
      </div>
    </div>
  )
}
export { QuotaBar }
