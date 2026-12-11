import * as React from "react"
import { cn } from "@kumi/utils"

interface BreakdownSeries {
  label: string
  segments: { name: string; value: number }[]
}

const SHADES = [1, 0.72, 0.45, 0.25]

function BreakdownChart({
  data,
  title = "Usage breakdown",
  unit = "TOK",
  className,
}: {
  data: BreakdownSeries[]
  title?: string
  unit?: string
  className?: string
}) {
  const [selectedSlice, setSelectedSlice] = React.useState(0)
  const active = data[selectedSlice] ?? data[0]

  const segmentTotals = React.useMemo(() => {
    if (!active) return []
    const sum = Math.max(1, active.segments.reduce((s, seg) => s + seg.value, 0))
    return active.segments.map((seg, i) => ({
      ...seg,
      pct: Math.round((seg.value / sum) * 100),
      shade: SHADES[i % SHADES.length],
    }))
  }, [active])

  return (
    <section
      data-slot="breakdown-chart"
      aria-label={title}
      className={cn(
        "flex w-full max-w-xl flex-col gap-3.5 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        <div className="flex flex-wrap gap-1">
          {data.map((row, idx) => (
            <button
              key={row.label}
              type="button"
              aria-pressed={idx === selectedSlice}
              onClick={() => setSelectedSlice(idx)}
              className={cn(
                "inline-flex min-h-11 items-center rounded-md px-2.5 py-0.5 font-dotmatrix text-[0.65rem] transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none",
                idx === selectedSlice
                  ? "bg-foreground text-background"
                  : "bg-muted/45 text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground",
              )}
            >
              {row.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex h-4 w-full overflow-hidden rounded-md bg-muted/40 gap-0.5">
        {segmentTotals.map((seg) => (
          <div
            key={seg.name}
            title={`${seg.name}: ${seg.value.toLocaleString()} ${unit}`}
            className="h-full bg-foreground transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{ width: `${Math.max(2, seg.pct)}%`, opacity: seg.shade }}
          />
        ))}
      </div>

      <div className="grid gap-1.5">
        {segmentTotals.map((seg) => (
          <div
            key={seg.name}
            className="flex items-center justify-between gap-2 rounded-lg bg-muted/35 px-3 py-1.5 text-xs"
          >
            <span className="flex items-center gap-2 text-foreground">
              <span
                aria-hidden
                className="size-2 rounded-sm bg-foreground"
                style={{ opacity: seg.shade }}
              />
              {seg.name}
            </span>
            <span className="font-dotmatrix text-muted-foreground tabular-nums">
              {seg.value.toLocaleString()} {unit} · <span className="text-foreground">{seg.pct}%</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

export { BreakdownChart }
export type { BreakdownSeries }
