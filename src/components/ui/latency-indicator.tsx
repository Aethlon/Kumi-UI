import { cn } from "@/lib/utils"

function LatencyIndicator({
  p50,
  p95,
  series = [],
  unit = "ms",
  className,
}: {
  p50: number
  p95: number
  series?: number[]
  unit?: string
  className?: string
}) {
  const max = Math.max(...series, p95, 1)

  return (
    <div
      data-slot="latency-indicator"
      className={cn("flex w-full max-w-sm flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]", className)}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro">Latency</p>
        <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">LAST 24 SAMPLES</p>
      </div>
      <div className="flex items-baseline gap-5">
        <span>
          <span className="font-dotmatrix text-2xl text-foreground">{p50}</span>
          <span className="ml-1 text-xs font-normal text-muted-foreground">{unit} p50</span>
        </span>
        <span>
          <span className={cn("font-dotmatrix text-2xl", p95 > p50 * 2 ? "text-rx-amber" : "text-foreground")}>{p95}</span>
          <span className="ml-1 text-xs font-normal text-muted-foreground">{unit} p95</span>
        </span>
      </div>
      {series.length > 0 ? (
        <div className="flex h-12 items-end gap-1" aria-hidden>
          {series.map((value, index) => (
            <span
              key={index}
              className={cn("min-w-1 flex-1 rounded-sm", value === p95 ? "bg-rx-amber" : "bg-brand/70")}
              style={{ height: `${Math.max(8, (value / max) * 100)}%` }}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}

export { LatencyIndicator }
