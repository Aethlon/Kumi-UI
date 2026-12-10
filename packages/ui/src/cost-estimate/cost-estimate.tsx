import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { estimateTokens } from "../token-count/token-count"
import type { CostEstimateProps } from "./cost-estimate.types"
import { formatCost } from "./cost-estimate.utils"
import { costEstimateVariants, type CostEstimateVariantProps } from "./cost-estimate.variants"

function CostEstimate({
  text,
  tokens,
  ratePer1K = 0.003,
  outputRatePer1K,
  currency = "$",
  budget,
  label = "Estimated cost",
  className,
  variant,
  size,
}: CostEstimateProps & CostEstimateVariantProps) {
  const tokenTotal = tokens ?? estimateTokens(text ?? "")
  const blendedRate =
    outputRatePer1K === undefined ? ratePer1K : (ratePer1K + outputRatePer1K) / 2
  const cost = (tokenTotal / 1000) * blendedRate
  const overBudget = budget !== undefined && cost > budget
  const remaining = budget === undefined ? undefined : budget - cost

  return (
    <div
      data-slot="cost-estimate"
      data-over-budget={overBudget || undefined}
      className={cn(costEstimateVariants({ variant, size }), className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-normal text-muted-foreground">{label}</span>
        <Badge variant="outline" className="font-dotmatrix">
          est.
        </Badge>
      </div>

      <p aria-live="polite" className="font-dotmatrix text-base text-foreground">
        <span
          data-slot="cost-estimate-amount"
          className="tabular-nums transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
        >
          {formatCost(cost, currency)}
        </span>
        <span className="ml-2 text-xs text-muted-foreground">
          ~{new Intl.NumberFormat("en-US").format(tokenTotal)} tokens ×{" "}
          {currency}
          {blendedRate.toFixed(4)}/1k
        </span>
      </p>

      {budget !== undefined ? (
        <p className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
          <span
            aria-hidden
            className={cn(
              "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              overBudget ? "bg-rx-rose" : "bg-rx-emerald",
            )}
          />
          <span data-slot="cost-estimate-budget">
            budget {formatCost(budget, currency)} ·{" "}
            {overBudget
              ? `${formatCost(cost - budget, currency)} over budget`
              : `${formatCost(remaining ?? 0, currency)} left`}
          </span>
        </p>
      ) : null}
    </div>
  )
}

export { CostEstimate }
