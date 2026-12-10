import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import { Gauge, TrendDown, TrendUp, Warning } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"

export const budgetTrackerVariants = cva(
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

export type BudgetTrackerVariantProps = VariantProps<typeof budgetTrackerVariants>

const FILL_TONE = {
  brand: "bg-brand",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
} as const

type BudgetTone = keyof typeof FILL_TONE
type Pacing = "over" | "ahead" | "on-pace" | "under"

export interface BudgetTrackerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Row title. */
  label?: string
  /** Amount spent so far, in the same unit as `limit`. */
  spent: number
  /** Total budget for the period (meter maximum). */
  limit: number
  /** Fraction of the period elapsed, 0–100. Drives the pacing marker. Defaults to 50. */
  elapsedPercent?: number
  /** Caption for the period, e.g. "June · team agents". */
  periodLabel?: string
  /** Percentage at which the bar turns amber. Defaults to 80. */
  warningAt?: number
  /** Formats amounts for display. Defaults to a `$` USD formatter. */
  formatValue?: (value: number) => string
}

function BudgetTracker({
  label = "Agent budget",
  spent,
  limit,
  elapsedPercent = 50,
  periodLabel,
  warningAt = 80,
  formatValue,
  variant,
  size,
  className,
  ...props
}: BudgetTrackerProps & BudgetTrackerVariantProps) {
  const format = formatValue ?? ((v: number) => `$${v.toLocaleString("en-US")}`)
  const safeLimit = Math.max(0, limit)
  const clampedSpent = Math.min(Math.max(0, spent), Math.max(safeLimit, 1))
  const percent = safeLimit > 0 ? Math.round((clampedSpent / safeLimit) * 100) : 0
  const over = spent > safeLimit && safeLimit > 0
  const tone: BudgetTone = over || percent >= 100 ? "rose" : percent >= warningAt ? "amber" : "brand"
  const remaining = safeLimit - spent
  const elapsed = Math.min(100, Math.max(0, elapsedPercent))
  const expected = (safeLimit * elapsed) / 100
  const delta = spent - expected
  const projected = elapsed > 0 ? (spent / elapsed) * 100 : spent
  const pacing: Pacing =
    over || percent >= 100
      ? "over"
      : delta > safeLimit * 0.1
        ? "ahead"
        : delta < -safeLimit * 0.1
          ? "under"
          : "on-pace"
  const pacingLabel =
    pacing === "over"
      ? "Over budget"
      : pacing === "ahead"
        ? "Ahead of pace"
        : pacing === "under"
          ? "Under pace"
          : "On pace"

  return (
    <div
      data-slot="budget-tracker"
      data-tone={tone}
      data-pacing={pacing}
      className={cn(budgetTrackerVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
            <Gauge size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
            <span className="truncate">{label}</span>
          </p>
          {periodLabel ? (
            <p className="mt-0.5 truncate text-xs font-normal text-muted-foreground">{periodLabel}</p>
          ) : null}
        </div>
        <Badge variant="outline" className="shrink-0">
          {pacing === "over" ? <Warning size={12} weight="light" aria-hidden /> : null}
          {pacing === "ahead" ? <TrendUp size={12} weight="light" aria-hidden /> : null}
          {pacing === "under" ? <TrendDown size={12} weight="light" aria-hidden /> : null}
          {pacingLabel}
        </Badge>
      </div>

      <div className="flex items-baseline justify-between gap-3">
        <p className="font-dotmatrix text-lg tabular-nums text-foreground">{format(spent)}</p>
        <p className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          of {format(safeLimit)} · {percent}%
        </p>
      </div>

      <ProgressPrimitive.Root
        role="meter"
        value={clampedSpent}
        min={0}
        max={Math.max(safeLimit, 1)}
        aria-label={label}
        aria-valuetext={`${format(spent)} of ${format(safeLimit)} budget (${percent}%), ${pacingLabel.toLowerCase()}`}
        className="w-full"
      >
        <ProgressTrack className="h-2">
          <ProgressIndicator
            className={cn(FILL_TONE[tone], "motion-reduce:transition-none [&>span]:hidden")}
          />
          <span
            aria-hidden
            className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-foreground/70"
            style={{ left: `${Math.min(100, Math.max(0, warningAt))}%` }}
          />
          <span
            aria-hidden
            className="absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 rounded-full bg-rx-sky"
            style={{ left: `${elapsed}%` }}
          />
        </ProgressTrack>
      </ProgressPrimitive.Root>

      <p className="text-xs font-normal text-muted-foreground">
        Sky marker is the expected pace at{" "}
        <span className="font-dotmatrix tabular-nums">{Math.round(elapsed)}%</span> of the period.
      </p>

      <dl className="grid grid-cols-3 gap-2 border-t border-border/35 pt-3">
        <div className="min-w-0">
          <dt className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">Remaining</dt>
          <dd
            className={cn(
              "mt-0.5 truncate font-dotmatrix text-xs tabular-nums",
              over ? "text-rx-rose" : "text-foreground",
            )}
          >
            {over ? `−${format(Math.abs(remaining))}` : format(Math.max(0, remaining))}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">Projected</dt>
          <dd className="mt-0.5 truncate font-dotmatrix text-xs tabular-nums text-foreground">
            {format(Math.round(projected))}
          </dd>
        </div>
        <div className="min-w-0">
          <dt className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">Pace Δ</dt>
          <dd
            className={cn(
              "mt-0.5 truncate font-dotmatrix text-xs tabular-nums",
              pacing === "over" || pacing === "ahead" ? "text-rx-amber" : "text-foreground",
            )}
          >
            {delta > 0 ? "+" : ""}
            {format(Math.round(delta))}
          </dd>
        </div>
      </dl>
    </div>
  )
}

export { BudgetTracker }
