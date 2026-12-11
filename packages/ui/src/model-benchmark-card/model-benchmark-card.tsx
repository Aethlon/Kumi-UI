import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

interface BenchmarkModel {
  name: string
  /** score 0..1 */
  score: number
  speed?: string
  cost?: string
}

function ModelBenchmarkCard({
  models,
  title = "Model benchmark",
  className,
}: {
  models: BenchmarkModel[]
  title?: string
  className?: string
}) {
  const sorted = [...models].sort((a, b) => b.score - a.score)
  const best = sorted[0]

  return (
    <div
      data-slot="model-benchmark-card"
      className={cn("flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]", className)}
    >
      <p className="text-sm font-normal text-foreground">{title}</p>
      <div className="s02-list-in grid gap-2.5">
        {sorted.map((model, index) => {
          const isBest = best !== undefined && model.name === best.name
          return (
            <div key={model.name} className="grid gap-1">
              <div className="flex items-baseline gap-2">
                <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
                  {model.name}
                </span>
                {isBest ? (
                  <Badge className="bg-brand/10 font-dotmatrix text-[0.55rem] text-brand">BEST</Badge>
                ) : null}
                <span className="font-dotmatrix text-xs text-muted-foreground">
                  {model.speed ? `${model.speed} · ` : ""}
                  {model.cost ? `${model.cost} · ` : ""}
                  {(model.score * 100).toFixed(0)}%
                </span>
              </div>
              <div
                role="meter"
                aria-valuenow={Math.round(model.score * 100)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${model.name} score`}
                className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
              >
                <span
                  className={cn(
                    "block h-full rounded-full transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                    isBest ? "bg-brand" : "bg-muted-foreground/60",
                  )}
                  style={{
                    width: `${Math.min(100, model.score * 100)}%`,
                    transitionDelay: `${Math.min(index * 60, 240)}ms`,
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export { ModelBenchmarkCard }
export type { BenchmarkModel }
