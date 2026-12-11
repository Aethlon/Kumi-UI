import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import { CircleCheckIcon as CheckCircle } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
export const successRateVariants = cva(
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

export type SuccessRateVariantProps = VariantProps<typeof successRateVariants>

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


export interface SuccessRateProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card title. */
  label?: string
  /** Success percentage, 0-100. */
  value: number
  /** Most recent outcomes, oldest first; `true` is a success. The last 50 render as ticks. */
  outcomes?: boolean[]
  /** Target percentage; the tick sits here. Defaults to 99. */
  target?: number
  /** Successful attempts, shown in the footer when provided. */
  successCount?: number
  /** Total attempts, shown in the footer when provided. */
  totalCount?: number
}
function SuccessRate({
  label = "Success rate",
  value,
  outcomes,
  target = 99,
  successCount,
  totalCount,
  variant,
  size,
  className,
  ...props
}: SuccessRateProps & SuccessRateVariantProps) {
  const clamped = Math.min(100, Math.max(0, value))
  const safeTarget = Math.min(100, Math.max(0, target))
  const fillTone: MeterTone = clamped >= safeTarget ? "brand" : clamped >= safeTarget - 5 ? "amber" : "rose"
  const derivedSuccess = outcomes?.filter(Boolean).length
  const successes = successCount ?? derivedSuccess
  const total = totalCount ?? outcomes?.length
  const recent = outcomes ? outcomes.slice(-50) : []
  const meterValue = clamped
  const meterMax = 100
  const meterLabel = label
  const meterValueText = `${Math.round(clamped)}% success rate against a ${safeTarget}% target${successes !== undefined && total !== undefined ? ` (${successes} of ${total} succeeded)` : ""}`
  const tickPercent = safeTarget
  /* Printed word for the fill tone, so colour is never the only signal. */
  const toneWord =
    fillTone === "brand" ? "On target" : fillTone === "amber" ? "Near target" : "Below target"
  const toneWordClass =
    fillTone === "brand"
      ? "text-brand"
      : fillTone === "amber"
        ? "text-rx-amber"
        : "text-rx-rose"

  return (
    <div
      data-slot="success-rate"
      data-tone={fillTone}
      className={cn(successRateVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <CheckCircle size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        <p className="flex shrink-0 items-center gap-2 font-dotmatrix text-xs whitespace-nowrap tabular-nums">
          <span
            data-tone-word=""
            className={cn(
              "inline-flex items-center gap-1.5 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              toneWordClass,
            )}
          >
            <span aria-hidden className="size-1.5 rounded-full bg-current" />
            {toneWord}
          </span>
          <span className="text-muted-foreground">TARGET {safeTarget}%</span>
        </p>
      </div>
      <p className="font-dotmatrix text-3xl tabular-nums text-foreground">
        <span key={Math.round(clamped)} className="inline-block s02-overlay-in">
          {Math.round(clamped)}
        </span>
        <span className="text-lg text-muted-foreground">%</span>
      </p>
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
              "duration-[400ms] ease-[var(--ease-smooth)] motion-reduce:transition-none [&>span]:hidden",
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
      {recent.length > 0 ? (
        <div aria-hidden className="flex flex-wrap gap-1">
          {recent.map((success, index) => (
            <span
              key={index}
              className={cn("h-4 w-1.5 rounded-full transition-colors duration-300 ease-[var(--ease-snappy)] motion-reduce:transition-none", success ? "bg-rx-emerald/80" : "bg-rx-rose")}
            />
          ))}
        </div>
      ) : null}
      {successes !== undefined && total !== undefined ? (
        <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {successes}/{total} SUCCEEDED
        </p>
      ) : null}
    </div>
  )
}
export { SuccessRate }
