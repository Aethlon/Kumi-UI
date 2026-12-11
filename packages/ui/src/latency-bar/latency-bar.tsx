import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import { TimerIcon as Timer } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
export const latencyBarVariants = cva(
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

export type LatencyBarVariantProps = VariantProps<typeof latencyBarVariants>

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


export interface LatencyBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Row title. */
  label?: string
  /** Measured latency in milliseconds (e.g. p95). */
  valueMs: number
  /** Latency budget in milliseconds; the tick sits here. */
  budgetMs: number
}
function LatencyBar({
  label = "p95 latency",
  valueMs,
  budgetMs,
  variant,
  size,
  className,
  ...props
}: LatencyBarProps & LatencyBarVariantProps) {
  const safeBudget = Math.max(1, budgetMs)
  const safeValue = Math.max(0, valueMs)
  const over = safeValue > safeBudget
  const fillTone: MeterTone = over ? "rose" : safeValue > safeBudget * 0.8 ? "amber" : "brand"
  const fmt = (n: number) => n.toLocaleString("en-US")
  const meterValue = safeValue
  const meterMax = Math.max(safeBudget, safeValue, 1)
  const meterLabel = label
  const meterValueText = `${fmt(Math.round(safeValue))} ms against a ${fmt(safeBudget)} ms budget${over ? ", over budget" : ", within budget"}`
  const tickPercent = (safeBudget / meterMax) * 100

  return (
    <div
      data-slot="latency-bar"
      data-tone={fillTone}
      data-over={over || undefined}
      className={cn(latencyBarVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Timer size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-sm whitespace-nowrap text-foreground tabular-nums">
          <span key={safeValue} className="s02-pop-in inline-block motion-reduce:animate-none">
            {fmt(Math.round(safeValue))}
          </span>
          <span className="ml-0.5 text-xs text-muted-foreground">ms</span>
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
          BUDGET {fmt(safeBudget)} MS
        </p>
        {over ? (
          <p className="font-dotmatrix text-xs whitespace-nowrap text-rx-rose tabular-nums">
            <span
              key={`over-${Math.round(safeValue - safeBudget)}`}
              className="s02-pop-in inline-block motion-reduce:animate-none"
            >
              OVER BY {fmt(Math.round(safeValue - safeBudget))} MS
            </span>
          </p>
        ) : (
          <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
            <span
              key={`headroom-${Math.round(safeBudget - safeValue)}`}
              className="s02-pop-in inline-block motion-reduce:animate-none"
            >
              {fmt(Math.round(safeBudget - safeValue))} MS HEADROOM
            </span>
          </p>
        )}
      </div>
    </div>
  )
}
export { LatencyBar }
