import * as React from "react"
import { cn } from "@kumi/utils"

interface LatencyBucket {
  hour: string
  p50: number
  p95: number
}

function LatencyRange({
  buckets,
  targetP95 = 900,
  title = "Latency p50–p95",
  className,
}: {
  buckets: LatencyBucket[]
  targetP95?: number
  title?: string
  className?: string
}) {
  const [hoverIdx, setHoverIdx] = React.useState<number>(buckets.length - 1)
  const maxMs = Math.max(targetP95 * 1.15, ...buckets.map((b) => b.p95), 100)
  const active = buckets[hoverIdx] ?? buckets[buckets.length - 1]
  const targetBottom = (targetP95 / maxMs) * 100

  return (
    <section
      data-slot="latency-range"
      aria-label={title}
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        {active ? (
          <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {active.hour} · P50 {active.p50}ms · P95{" "}
            <span className="text-foreground">{active.p95}ms</span>
          </p>
        ) : null}
      </div>

      <div className="relative flex h-32 items-end gap-1.5 pt-2">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 border-t border-dashed border-muted-foreground/50"
          style={{ bottom: `${targetBottom}%` }}
        />
        {buckets.map((bucket, idx) => {
          const bottomPct = (bucket.p50 / maxMs) * 100
          const heightPct = Math.max(6, ((bucket.p95 - bucket.p50) / maxMs) * 100)
          const overTarget = bucket.p95 > targetP95
          const isLatest = idx === buckets.length - 1
          const isFocused = idx === hoverIdx
          return (
            <button
              key={bucket.hour}
              type="button"
              onMouseEnter={() => setHoverIdx(idx)}
              onFocus={() => setHoverIdx(idx)}
              onClick={() => setHoverIdx(idx)}
              aria-label={`${bucket.hour}: p50 ${bucket.p50}ms, p95 ${bucket.p95}ms`}
              className="relative h-full flex-1 rounded outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <span
                className={cn(
                  "absolute inset-x-1 rounded-sm transition-all duration-200",
                  isLatest || isFocused ? "bg-foreground" : "bg-foreground/45",
                  overTarget && "ring-1 ring-foreground/60",
                )}
                style={{
                  bottom: `${bottomPct}%`,
                  height: `${heightPct}%`,
                  backgroundImage: overTarget
                    ? "repeating-linear-gradient(-45deg, transparent, transparent 2px, color-mix(in srgb, var(--background) 35%, transparent) 2px, color-mix(in srgb, var(--background) 35%, transparent) 4px)"
                    : undefined,
                }}
              />
            </button>
          )
        })}
      </div>

      <div className="flex items-center justify-between font-dotmatrix text-[0.65rem] text-muted-foreground">
        <span>TARGET P95 ≤ {targetP95}MS</span>
        <span>{buckets.length}H WINDOW</span>
      </div>
    </section>
  )
}

export { LatencyRange }
export type { LatencyBucket }
