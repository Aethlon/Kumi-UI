import type * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import {
  CurrencyDollarIcon as CurrencyDollar,
  TrendDownIcon as TrendDown,
  TrendUpIcon as TrendUp,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"

export const costPanelVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "gap-2 p-3 text-xs", default: "", lg: "gap-4 p-5" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)
export type CostPanelVariantProps = VariantProps<typeof costPanelVariants>

export interface CostPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Panel heading. Defaults to "Cost". */
  title?: string
  /** Period label shown next to the heading, e.g. "LAST 7 DAYS". */
  periodLabel?: string
  /** Total spend for the period. */
  totalCost: number
  /** Formats money for display. Defaults to USD with two decimals. */
  formatValue?: (value: number) => string
  /** Number of runs/calls behind the total. */
  calls?: number
  /** Tokens behind the total, shown compactly. */
  tokens?: number
  /** Optional spend budget; renders a budget bar when set. */
  budget?: number
  /** Period-over-period change in percent; positive reads rose, negative emerald. */
  deltaPercent?: number
  /** Footer note under the stats. */
  footerNote?: string
}

function formatCompact(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 1000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return String(Math.round(value))
}

function CostPanel({
  title = "Cost",
  periodLabel,
  totalCost,
  formatValue,
  calls,
  tokens,
  budget,
  deltaPercent,
  footerNote,
  variant,
  size,
  className,
  ...props
}: CostPanelProps & CostPanelVariantProps) {
  const format = formatValue ?? ((value: number) => `$${value.toFixed(2)}`)
  const safeBudget = budget !== undefined ? Math.max(0, budget) : undefined
  const budgetPercent = safeBudget && safeBudget > 0 ? Math.min(100, Math.round((Math.max(0, totalCost) / safeBudget) * 100)) : 0
  const overBudget = safeBudget !== undefined && totalCost > safeBudget
  const formattedTotal = format(totalCost)

  const stats = [
    calls !== undefined ? { label: "CALLS", value: calls.toLocaleString("en-US") } : null,
    tokens !== undefined ? { label: "TOKENS", value: formatCompact(tokens) } : null,
    calls && calls > 0 ? { label: "AVG / CALL", value: format(totalCost / calls) } : null,
  ].filter((stat): stat is { label: string; value: string } => stat !== null)

  return (
    <div data-slot="cost-panel" data-over-budget={overBudget} className={cn(costPanelVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-start justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <CurrencyDollar size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
          {periodLabel ? (
            <span className="shrink-0 font-dotmatrix text-[0.65rem] tracking-widest whitespace-nowrap text-muted-foreground uppercase">{periodLabel}</span>
          ) : null}
        </p>
        {deltaPercent !== undefined ? (
          <Badge
            variant="outline"
            data-direction={deltaPercent > 0 ? "up" : deltaPercent < 0 ? "down" : "flat"}
            className={cn(
              "shrink-0 font-dotmatrix text-[0.65rem] tracking-widest tabular-nums uppercase transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              deltaPercent > 0 ? "text-rx-rose" : deltaPercent < 0 ? "text-rx-emerald" : "text-muted-foreground",
            )}
          >
            {deltaPercent > 0 ? (
              <TrendUp size={12} weight="light" aria-hidden className="transition-transform duration-200 ease-[var(--ease-snappy)]" />
            ) : deltaPercent < 0 ? (
              <TrendDown size={12} weight="light" aria-hidden className="transition-transform duration-200 ease-[var(--ease-snappy)]" />
            ) : null}
            <span className="sr-only">
              {deltaPercent > 0 ? "Spend up" : deltaPercent < 0 ? "Spend down" : "Spend flat"}{" "}
            </span>
            {deltaPercent > 0 ? "+" : ""}
            {deltaPercent}%
          </Badge>
        ) : null}
      </div>

      <p
        aria-live="polite"
        className="min-w-0 truncate font-dotmatrix text-3xl font-normal text-foreground tabular-nums"
      >
        <span
          key={formattedTotal}
          className="inline-block motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
        >
          {formattedTotal}
        </span>
      </p>

      {stats.length > 0 ? (
        <div className="s02-list-in grid grid-cols-3 gap-2">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="min-w-0 rounded-lg border border-border/35 bg-muted/40 px-2 py-1.5 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            >
              <p className="font-dotmatrix text-[0.6rem] tracking-widest whitespace-nowrap text-muted-foreground uppercase">{stat.label}</p>
              <p className="truncate font-dotmatrix text-sm text-foreground tabular-nums">{stat.value}</p>
            </div>
          ))}
        </div>
      ) : null}

      {safeBudget !== undefined ? (
        <div className="grid gap-1.5">
          <div
            role="progressbar"
            aria-valuenow={budgetPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${title} budget`}
            aria-valuetext={`${format(totalCost)} of ${format(safeBudget)} budget (${budgetPercent}%)`}
            data-over-budget={overBudget || undefined}
            className="flex h-2 w-full overflow-hidden rounded-full bg-muted"
          >
            <span
              data-part="budget-fill"
              className={cn(
                "h-full rounded-full transition-[width,background-color] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                overBudget ? "bg-rx-rose" : budgetPercent >= 80 ? "bg-rx-amber" : "bg-brand",
              )}
              style={{ width: `${budgetPercent}%` }}
            />
          </div>
          <p className="flex flex-wrap items-baseline justify-between gap-x-3 font-dotmatrix text-xs tabular-nums">
            <span className="text-foreground">
              <span
                key={budgetPercent}
                className="inline-block motion-safe:[animation:s02-item-in_240ms_var(--ease-snappy)_both]"
              >
                {budgetPercent}% OF BUDGET
              </span>
            </span>
            <span className={cn("transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", overBudget ? "text-rx-rose" : "text-muted-foreground")}>
              {overBudget ? `OVER BY ${format(totalCost - safeBudget)}` : `${format(Math.max(0, safeBudget - totalCost))} LEFT`}
            </span>
          </p>
        </div>
      ) : null}

      {footerNote ? <p className="text-xs font-normal text-muted-foreground">{footerNote}</p> : null}
    </div>
  )
}
export { CostPanel }
