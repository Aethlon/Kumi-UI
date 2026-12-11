import * as React from "react"

import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

interface EvalMetric {
  label: string
  /** score 0..1 */
  score: number
}

function EvalDashboard({
  metrics,
  title = "Evaluation",
  className,
}: {
  metrics: EvalMetric[]
  title?: string
  className?: string
}) {
  const average =
    metrics.length > 0 ? metrics.reduce((sum, m) => sum + m.score, 0) / metrics.length : 0

  /* Bars grow once on mount, staggered within the 300ms chart budget. */
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div
      data-slot="eval-dashboard"
      className={cn("flex w-full max-w-md flex-col gap-3.5 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]", className)}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <Badge className="bg-brand/10 font-dotmatrix text-[0.65rem] text-brand">
          AVG {(average * 100).toFixed(0)}%
        </Badge>
      </div>
      {metrics.length === 0 ? (
        <p className="py-1 text-sm font-normal text-muted-foreground">
          No evaluation metrics yet.
        </p>
      ) : (
        <div className="grid gap-3">
          {metrics.map((metric, metricIndex) => {
            const pct = Math.min(100, Math.max(0, metric.score * 100))
            const verdict = pct >= 75 ? "passing" : pct >= 50 ? "needs attention" : "failing"
            return (
              <div key={metric.label} className="grid gap-1.5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-normal text-foreground">{metric.label}</span>
                  <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                    {pct.toFixed(0)}%<span className="sr-only"> · {verdict}</span>
                  </span>
                </div>
                <div
                  role="meter"
                  aria-valuenow={Math.round(pct)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={metric.label}
                  className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
                >
                  <span
                    className={cn(
                      "block h-full rounded-full transition-[width,background-color] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                      pct >= 75 ? "bg-brand" : pct >= 50 ? "bg-rx-amber" : "bg-rx-rose",
                    )}
                    style={{
                      width: mounted ? `${pct}%` : "0%",
                      transitionDelay: `${Math.min(240, metricIndex * 40)}ms`,
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export { EvalDashboard }
export type { EvalMetric }
