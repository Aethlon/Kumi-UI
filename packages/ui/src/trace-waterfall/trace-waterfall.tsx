import { cn } from "@kumi/utils"

interface TraceSpan {
  label: string
  /** start offset in percent */
  start: number
  /** duration in percent */
  duration: number
  depth?: number
  cost?: string
}

function TraceWaterfall({
  spans,
  title = "Execution trace",
  className,
}: {
  spans: TraceSpan[]
  title?: string
  className?: string
}) {
  return (
    <div
      data-slot="trace-waterfall"
      className={cn("flex w-full max-w-xl flex-col gap-2 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]", className)}
    >
      <p className="text-sm font-normal text-foreground">{title}</p>
      <div className="grid gap-1.5">
        {spans.map((span, index) => (
          <div key={index} className="flex items-center gap-3">
            <span
              className="w-44 shrink-0 truncate text-xs font-normal text-muted-foreground"
              style={{ paddingLeft: `${(span.depth ?? 0) * 14}px` }}
            >
              {span.label}
            </span>
            <div className="relative h-4 flex-1 rounded-md bg-muted/40">
              <div
                title={`${span.label} · ${Math.round(span.duration)}% of run`}
                className="absolute top-1/2 h-2.5 -translate-y-1/2 rounded-full bg-brand transition-all duration-500 ease-[var(--ease-smooth)]"
                style={{
                  left: `${Math.min(96, Math.max(0, span.start))}%`,
                  width: `${Math.max(2, span.duration)}%`,
                  opacity: 1 - (span.depth ?? 0) * 0.18,
                }}
              />
            </div>
            {span.cost ? (
              <span className="w-14 shrink-0 text-right font-dotmatrix text-[0.65rem] text-muted-foreground">
                {span.cost}
              </span>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  )
}

export { TraceWaterfall }
export type { TraceSpan }
