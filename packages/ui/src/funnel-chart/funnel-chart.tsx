import { cn } from "@kumi/utils"

interface FunnelStage {
  label: string
  value: number
}

function FunnelChart({
  stages,
  className,
}: {
  stages: FunnelStage[]
  className?: string
}) {
  const max = Math.max(...stages.map((stage) => stage.value), 1)

  return (
    <div data-slot="funnel-chart" className={cn("flex w-full max-w-md flex-col gap-1.5", className)}>
      {stages.map((stage, index) => {
        const width = Math.max(12, (stage.value / max) * 100)
        const conversion =
          index > 0 && stages[index - 1].value > 0
            ? Math.round((stage.value / stages[index - 1].value) * 100)
            : null
        return (
          <div key={stage.label} className="grid gap-1">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm font-normal text-foreground">{stage.label}</span>
              <span className="font-dotmatrix text-xs text-muted-foreground">
                {stage.value.toLocaleString("en-US")}
                {conversion !== null ? <span className="text-brand"> · {conversion}%</span> : null}
              </span>
            </div>
            <div
              className="mx-auto h-7 rounded-md transition-all duration-500 ease-[var(--ease-smooth)]"
              style={{
                width: `${width}%`,
                backgroundColor: `color-mix(in srgb, var(--brand) ${88 - index * 13}%, transparent)`,
                transitionDelay: `${index * 60}ms`,
              }}
            />
          </div>
        )
      })}
    </div>
  )
}

export { FunnelChart }
export type { FunnelStage }
