import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { Timer } from "@phosphor-icons/react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"

export const errorBudgetCardVariants = cva(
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

export type ErrorBudgetCardVariantProps = VariantProps<typeof errorBudgetCardVariants>

export interface ErrorBudgetCardProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string
  /** Budget still remaining, percent (0–100). */
  remainingPercent: number
  /** Total budget expressed in minutes, for a "minutes left" caption. */
  totalMinutes?: number
  windowLabel?: string
  resetLabel?: string
}

type ErrorBudgetTone = "brand" | "amber" | "rose"

const FILL_CLASS: Record<ErrorBudgetTone, string> = {
  brand: "bg-brand",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
}

function toneFor(remaining: number): ErrorBudgetTone {
  if (remaining > 25) return "brand"
  if (remaining > 10) return "amber"
  return "rose"
}

function ErrorBudgetCard({
  label = "Error budget",
  remainingPercent,
  totalMinutes,
  windowLabel,
  resetLabel,
  variant,
  size,
  className,
  ...props
}: ErrorBudgetCardProps & ErrorBudgetCardVariantProps) {
  const remaining = Math.min(100, Math.max(0, remainingPercent))
  const consumed = Math.round((100 - remaining) * 10) / 10
  const tone = toneFor(remaining)
  const minutesLeft =
    totalMinutes !== undefined ? Math.round(Math.max(0, totalMinutes) * (remaining / 100)) : undefined

  return (
    <div
      data-slot="error-budget-card"
      data-tone={tone}
      className={cn(errorBudgetCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Timer size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        {windowLabel ? (
          <p className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground">
            {windowLabel}
          </p>
        ) : null}
      </div>

      <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
        <p className="font-dotmatrix text-2xl tabular-nums text-foreground">
          {remaining.toFixed(0)}
          <span className="text-base text-muted-foreground">%</span>
        </p>
        <p className="text-xs font-normal whitespace-nowrap text-muted-foreground">remaining</p>
        <p className="ml-auto font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {consumed.toFixed(0)}% CONSUMED
        </p>
      </div>

      <ProgressPrimitive.Root
        role="meter"
        value={remaining}
        min={0}
        max={100}
        aria-label={`${label} remaining`}
        aria-valuetext={`${remaining.toFixed(0)}% of the error budget remains, ${consumed.toFixed(0)}% consumed`}
        className="w-full"
      >
        <ProgressTrack className="h-2">
          <ProgressIndicator
            className={cn(FILL_CLASS[tone], "motion-reduce:transition-none [&>span]:hidden")}
          />
        </ProgressTrack>
      </ProgressPrimitive.Root>

      <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        {minutesLeft !== undefined ? (
          <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
            {minutesLeft} MIN LEFT
          </p>
        ) : (
          <span />
        )}
        {resetLabel ? (
          <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
            {resetLabel}
          </p>
        ) : null}
      </div>
    </div>
  )
}

export { ErrorBudgetCard }
