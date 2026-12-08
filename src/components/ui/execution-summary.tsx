import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface SummaryMetric {
  label: string
  value: string
}

function ExecutionSummary({
  title = "Execution summary",
  outcome = "complete",
  summary,
  metrics = [],
  className,
}: {
  title?: string
  outcome?: string
  summary?: string
  metrics?: SummaryMetric[]
  className?: string
}) {
  return (
    <div
      data-slot="execution-summary"
      className={cn("flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]", className)}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <Badge className="bg-brand/10 font-dotmatrix text-[0.6rem] text-brand">
          {outcome.toUpperCase()}
        </Badge>
      </div>
      {summary ? (
        <p className="text-sm font-normal text-muted-foreground">{summary}</p>
      ) : null}
      {metrics.length > 0 ? (
        <div className="grid grid-cols-3 gap-3">
          {metrics.map((metric) => (
            <div key={metric.label} className="grid gap-1">
              <span className="text-micro">{metric.label}</span>
              <span className="truncate font-dotmatrix text-base text-foreground">
                {metric.value}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  )
}

export { ExecutionSummary }
export type { SummaryMetric }
