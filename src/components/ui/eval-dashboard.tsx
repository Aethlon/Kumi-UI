import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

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
      <div className="grid gap-3">
        {metrics.map((metric) => {
          const pct = Math.min(100, Math.max(0, metric.score * 100))
          return (
            <div key={metric.label} className="grid gap-1.5">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-normal text-foreground">{metric.label}</span>
                <span className="font-dotmatrix text-xs text-muted-foreground">{pct.toFixed(0)}%</span>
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
                    "block h-full rounded-full transition-all duration-500 ease-[var(--ease-smooth)]",
                    pct >= 75 ? "bg-brand" : pct >= 50 ? "bg-rx-amber" : "bg-rx-rose",
                  )}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export { EvalDashboard }
export type { EvalMetric }
