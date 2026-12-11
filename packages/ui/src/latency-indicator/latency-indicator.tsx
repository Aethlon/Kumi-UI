import { cn } from "@kumi/utils"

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
  const elevated = p95 > p50 * 2

  return (
    <div
      data-slot="latency-indicator"
      data-status={elevated ? "elevated" : "within-range"}
      className={cn("flex w-full max-w-sm flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]", className)}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro">Latency</p>
        <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">LAST 24 SAMPLES</p>
      </div>
      <div aria-live="polite" className="flex items-baseline gap-5">
        <span>
          <span
            key={p50}
            className="inline-block font-dotmatrix text-2xl text-foreground tabular-nums motion-safe:s02-dialog-in"
          >
            {p50}
          </span>
          <span className="ml-1 text-xs font-normal text-muted-foreground">{unit} p50</span>
        </span>
        <span>
          <span
            key={p95}
            className={cn(
              "inline-block font-dotmatrix text-2xl tabular-nums motion-safe:s02-dialog-in",
              elevated ? "text-rx-amber" : "text-foreground",
            )}
          >
            {p95}
          </span>
          <span className="ml-1 text-xs font-normal text-muted-foreground">{unit} p95</span>
        </span>
      </div>
      <p className="flex items-center gap-1.5 font-dotmatrix text-[0.65rem] tracking-widest uppercase">
        <span
          aria-hidden
          className={cn("size-1.5 rounded-full", elevated ? "bg-rx-amber" : "bg-rx-emerald")}
        />
        <span className={elevated ? "text-rx-amber" : "text-muted-foreground"}>
          {elevated ? "p95 elevated — over 2× p50" : "p95 within range"}
        </span>
      </p>
      {series.length > 0 ? (
        <div className="flex h-12 items-end gap-1 motion-safe:s02-list-in" aria-hidden>
          {series.map((value, index) => (
            <span
              key={index}
              data-value={value}
              className={cn(
                "min-w-1 flex-1 rounded-sm transition-[height] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                value === p95 && elevated ? "bg-rx-amber" : "bg-brand/70",
              )}
              style={{ height: `${Math.max(8, (value / max) * 100)}%` }}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}

export { LatencyIndicator }
