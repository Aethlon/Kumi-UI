import * as React from "react"

import { SegmentedControl } from "../segmented-control/segmented-control"
import { cn } from "@kumi/utils"

interface CostWaterfallStep {
  label: string
  cost: number
  tokens?: number
}

function formatMoney(value: number) {
  return `$${value.toFixed(2)}`
}

function formatTokens(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 1000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return String(Math.round(value))
}

function CostWaterfall({
  steps,
  title = "Cost waterfall",
  className,
}: {
  steps: CostWaterfallStep[]
  title?: string
  className?: string
}) {
  const [metric, setMetric] = React.useState<"cost" | "tokens">("cost")

  const values = steps.map((step) =>
    metric === "cost" ? Math.max(0, step.cost) : Math.max(0, step.tokens ?? 0),
  )
  const total = values.reduce((sum, value) => sum + value, 0)
  const maxShare = total > 0 ? Math.max(...values.map((value) => value / total)) : 0

  /* Each bar starts where the previous one ended. */
  const offsets: number[] = []
  let running = 0
  for (const value of values) {
    offsets.push(total > 0 ? (running / total) * 100 : 0)
    running += value
  }

  const formatValue = (value: number) =>
    metric === "cost" ? formatMoney(value) : formatTokens(value)

  return (
    <div
      data-slot="cost-waterfall"
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-baseline gap-3">
          <p className="text-sm font-normal text-foreground">{title}</p>
          <p className="font-dotmatrix text-xs text-muted-foreground">
            {metric === "cost"
              ? `${formatMoney(total)} TOTAL`
              : `${formatTokens(total)} TOKENS`}
          </p>
        </div>
        <SegmentedControl
          size="sm"
          value={metric}
          onValueChange={(value) => setMetric(value === "tokens" ? "tokens" : "cost")}
          options={[
            { value: "cost", label: "$" },
            { value: "tokens", label: "Tokens" },
          ]}
        />
      </div>
      <div className="grid gap-1.5">
        {steps.map((step, index) => {
          const value = values[index]
          const share = total > 0 ? value / total : 0
          const offset = offsets[index]
          const width =
            value > 0
              ? Math.min(100 - offset, Math.max(1.2, share * 100))
              : 0
          const opacity =
            total > 0 && value > 0 && maxShare > 0
              ? 0.35 + 0.65 * (share / maxShare)
              : 0
          return (
            <div key={`${step.label}-${index}`} className="flex items-center gap-3">
              <span className="w-24 shrink-0 truncate text-xs font-normal text-muted-foreground sm:w-40">
                {step.label}
              </span>
              <div className="relative h-4 min-w-8 flex-1 rounded-md bg-muted/40">
                <div
                  aria-hidden
                  data-worth={formatValue(value)}
                  className="absolute top-1/2 h-2.5 -translate-y-1/2 rounded-full bg-brand transition-[width,opacity] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
                  style={{
                    left: `${offset}%`,
                    width: `${width}%`,
                    opacity,
                    /* Chart stagger stays within the 300ms budget. */
                    transitionDelay: `${Math.min(240, index * 40)}ms`,
                  }}
                />
              </div>
              <span className="w-16 shrink-0 text-right font-dotmatrix text-xs text-muted-foreground">
                {formatValue(value)}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export { CostWaterfall }
export type { CostWaterfallStep }
