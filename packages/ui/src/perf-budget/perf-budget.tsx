import * as React from "react"
import { ShieldCheckIcon as ShieldCheck } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Progress } from "../progress/progress"
import { perfBudgetVariants, type PerfBudgetVariantProps } from "./perf-budget.variants"
import type { PerfBudgetProps } from "./perf-budget.types"

function defaultFormat(value: number, unit?: string) {
  const amount = Number.isInteger(value) ? String(value) : value.toFixed(1)
  return unit ? `${amount} ${unit}` : amount
}

function PerfBudget({
  className,
  variant = "default",
  size = "md",
  title = "Performance budget",
  budgets = [],
  formatValue,
  emptyLabel = "No budgets set",
  ...props
}: PerfBudgetProps & PerfBudgetVariantProps) {
  const format = formatValue ?? defaultFormat
  const passingCount = budgets.filter((item) => item.current <= item.budget).length
  /* Bars grow from zero once on mount, then tween with value changes
     (Progress indicator transition); reduced motion collapses to the end. */
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    const frame = window.requestAnimationFrame(() => setMounted(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  return (
    <div
      data-slot="perf-budget"
      className={cn(perfBudgetVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <ShieldCheck
            size={16}
            weight="light"
            aria-hidden="true"
            className="shrink-0 text-brand"
          />
          <span className="truncate">{title}</span>
        </p>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          <span key={`${passingCount}/${budgets.length}`} className="s02-pop-in inline-block motion-reduce:animate-none">
            {passingCount}/{budgets.length} PASSING
          </span>
        </p>
      </div>

      {budgets.length === 0 ? (
        <p className="rounded-lg border border-border/35 bg-muted/40 px-3 py-4 text-center text-sm text-muted-foreground">
          {emptyLabel}
        </p>
      ) : (
        <ul className="s02-list-in flex flex-col gap-3 motion-reduce:animate-none">
          {budgets.map((item) => {
            const passing = item.current <= item.budget
            const percent =
              item.budget > 0 ? Math.round((item.current / item.budget) * 100) : item.current > 0 ? 100 : 0
            const headroom = Math.abs(item.budget - item.current)
            return (
              <li
                key={item.id}
                data-budget={item.id}
                data-passing={passing ? "true" : "false"}
                className="flex flex-col gap-1.5"
              >
                <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="min-w-0 flex-1 truncate text-sm text-foreground">
                    {item.label}
                  </span>
                  <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                    {format(item.current, item.unit)}
                    <span className="text-muted-foreground/60"> / </span>
                    {format(item.budget, item.unit)}
                  </span>
                  <Badge
                    variant="outline"
                    className={cn(
                      "font-dotmatrix text-xs",
                      passing ? "text-rx-emerald" : "text-rx-rose",
                    )}
                  >
                    {passing ? "PASS" : "FAIL"}
                  </Badge>
                </div>
                <Progress
                  value={mounted ? Math.min(100, Math.max(0, percent)) : 0}
                  aria-label={`${item.label} uses ${percent} percent of its budget, ${passing ? "passing" : "failing"}`}
                  className={cn(
                    "motion-reduce:[&_[data-slot=progress-indicator]]:transition-none",
                    passing
                      ? "[&_[data-slot=progress-indicator]]:bg-rx-emerald"
                      : "[&_[data-slot=progress-indicator]]:bg-rx-rose",
                  )}
                />
                <p className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <span key={percent} className="s02-pop-in inline-block font-dotmatrix text-xs text-muted-foreground tabular-nums motion-reduce:animate-none">
                    {percent}% USED
                  </span>
                  <span
                    className={cn(
                      "font-dotmatrix text-xs tabular-nums",
                      passing ? "text-muted-foreground" : "text-rx-rose",
                    )}
                  >
                    {passing
                      ? `${format(headroom, item.unit)} LEFT`
                      : `${format(headroom, item.unit)} OVER`}
                  </span>
                </p>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { PerfBudget }
