import * as React from "react"
import { cn } from "@kumi/utils"

interface AgentTimeBucket {
  id: string
  label: string
  seconds: number
  intensity?: number
}

function formatSeconds(sec: number) {
  if (sec >= 60) {
    const mins = Math.floor(sec / 60)
    const rem = Math.round(sec % 60)
    return `${mins}m ${String(rem).padStart(2, "0")}s`
  }
  return `${sec.toFixed(1).replace(/\.0$/, "")}s`
}

function AgentTimeSplit({
  buckets,
  title = "Time allocation",
  tickCount = 48,
  className,
}: {
  buckets: AgentTimeBucket[]
  title?: string
  tickCount?: number
  className?: string
}) {
  const [activeId, setActiveId] = React.useState<string | null>(null)
  const total = Math.max(
    0.001,
    buckets.reduce((sum, b) => sum + Math.max(0, b.seconds), 0),
  )

  const ticks = React.useMemo(() => {
    const out: { bucketId: string; shade: number }[] = []
    buckets.forEach((bucket, index) => {
      const share = Math.max(0, bucket.seconds) / total
      const count = Math.max(1, Math.round(share * tickCount))
      const shade = bucket.intensity ?? Math.max(0.22, 1 - index * 0.24)
      for (let i = 0; i < count && out.length < tickCount; i += 1) {
        out.push({ bucketId: bucket.id, shade })
      }
    })
    while (out.length < tickCount && buckets.length > 0) {
      out.push({
        bucketId: buckets[buckets.length - 1].id,
        shade: 0.2,
      })
    }
    return out
  }, [buckets, tickCount, total])

  return (
    <section
      data-slot="agent-time-split"
      aria-label={title}
      className={cn(
        "flex w-full max-w-lg flex-col gap-3.5 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        <p className="font-dotmatrix text-sm text-foreground tabular-nums">
          {formatSeconds(total)}
        </p>
      </div>

      <div
        className="flex h-7 items-stretch gap-[2px]"
        role="img"
        aria-label={`Time split across ${buckets.length} buckets totaling ${formatSeconds(total)}`}
      >
        {ticks.map((tick, idx) => {
          const dimmed = activeId !== null && activeId !== tick.bucketId
          return (
            <span
              key={idx}
              className="flex-1 rounded-[2px] bg-foreground transition-[opacity,transform] duration-200 ease-[var(--ease-snappy)]"
              style={{
                opacity: dimmed ? 0.14 : tick.shade,
                transform: activeId === tick.bucketId ? "scaleY(1.08)" : undefined,
              }}
            />
          )
        })}
      </div>

      <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {buckets.map((bucket, index) => {
          const pct = Math.round((bucket.seconds / total) * 100)
          const shade = bucket.intensity ?? Math.max(0.22, 1 - index * 0.24)
          const active = activeId === bucket.id
          return (
            <li key={bucket.id}>
              <button
                type="button"
                aria-pressed={active}
                onMouseEnter={() => setActiveId(bucket.id)}
                onMouseLeave={() => setActiveId(null)}
                onClick={() => setActiveId(active ? null : bucket.id)}
                className={cn(
                  "flex w-full flex-col gap-1 rounded-lg px-2.5 py-2 text-left transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  active ? "bg-muted/75" : "bg-muted/35 hover:bg-muted/55",
                )}
              >
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span
                    aria-hidden
                    className="size-1.5 shrink-0 rounded-full bg-foreground"
                    style={{ opacity: shade }}
                  />
                  <span className="truncate">{bucket.label}</span>
                </span>
                <span className="font-dotmatrix text-xs text-foreground tabular-nums">
                  {formatSeconds(bucket.seconds)}{" "}
                  <span className="text-muted-foreground">· {pct}%</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export { AgentTimeSplit }
export type { AgentTimeBucket }
