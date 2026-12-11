import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import { CurrencyDollarIcon as CurrencyDollar } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
export const budgetBarVariants = cva(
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

export type BudgetBarVariantProps = VariantProps<typeof budgetBarVariants>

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


export interface BudgetBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Row title. */
  label?: string
  /** Amount spent so far, in the same unit as `budget`. */
  spent: number
  /** Total budget (meter maximum). */
  budget: number
  /** Percentage at which the bar turns amber. Defaults to 80. */
  warningAt?: number
  /** Formats amounts for display. Defaults to a `$` USD formatter. */
  formatValue?: (value: number) => string
}
function BudgetBar({
  label = "Monthly budget",
  spent,
  budget,
  warningAt = 80,
  formatValue,
  variant,
  size,
  className,
  ...props
}: BudgetBarProps & BudgetBarVariantProps) {
  const format = formatValue ?? ((value: number) => `$${value.toLocaleString("en-US")}`)
  const safeBudget = Math.max(0, budget)
  const clampedSpent = Math.min(Math.max(0, spent), safeBudget)
  const percent = safeBudget > 0 ? Math.round((clampedSpent / safeBudget) * 100) : 0
  const over = spent > safeBudget && safeBudget > 0
  const fillTone: MeterTone = over || percent >= 100 ? "rose" : percent >= warningAt ? "amber" : "brand"
  const remaining = safeBudget - spent
  const meterValue = clampedSpent
  const meterMax = Math.max(safeBudget, 1)
  const meterLabel = label
  const meterValueText = `${format(spent)} of ${format(safeBudget)} budget (${percent}%)`
  const tickPercent = Math.min(100, Math.max(0, warningAt))

  return (
    <div
      data-slot="budget-bar"
      data-tone={fillTone}
      className={cn(budgetBarVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <CurrencyDollar size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {format(spent)}<span className="text-muted-foreground/60"> / </span>{format(safeBudget)}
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
              "transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none [&>span]:hidden",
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
        <p className="font-dotmatrix text-xs tabular-nums text-foreground">{percent}% SPENT</p>
        {over ? (
          <p className="font-dotmatrix text-xs whitespace-nowrap text-rx-rose tabular-nums">
            OVER BY {format(Math.abs(remaining))}
          </p>
        ) : percent >= warningAt ? (
          <p className="text-xs font-normal whitespace-nowrap text-rx-amber">
            Near limit <span className="font-dotmatrix tabular-nums">{format(Math.max(0, remaining))} left</span>
          </p>
        ) : (
          <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
            {format(Math.max(0, remaining))} LEFT
          </p>
        )}
      </div>
    </div>
  )
}
export { BudgetBar }
