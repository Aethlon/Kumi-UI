import * as React from "react"
import { ActivityIcon as Pulse } from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { cn } from "@kumi/utils"

interface TraceSpan {
  label: string
  start: number
  duration: number
  depth?: number
  cost?: string
}

function TraceWaterfall({
  spans,
  title = "Trace waterfall",
  subtitle,
  showTelemetry = true,
  className,
}: {
  spans: TraceSpan[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const [selectedIdx, setSelectedIdx] = React.useState<number>(0)
  const [mounted, setMounted] = React.useState(false)
  const selected = spans[selectedIdx]

  /* Bars grow from zero once on mount (staggered ≤150ms); under
     reduced motion the global duration collapse makes this instant. */
  React.useEffect(() => {
    const frame = window.requestAnimationFrame?.(() => setMounted(true)) ?? 0
    if (!frame) setMounted(true)
    return () => window.cancelAnimationFrame?.(frame)
  }, [])

  const totalEnd = Math.max(
    100,
    ...spans.map((s) => Math.max(0, s.start) + Math.max(1, s.duration)),
  )
  const maxDepth = spans.reduce((m, s) => Math.max(m, s.depth ?? 0), 0)

  return (
    <AgentSurface
      data-slot="trace-waterfall"
      aria-label={title}
      className={cn("max-w-2xl", className)}
    >
      <AgentSurfaceHeader
        icon={<Pulse size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={<AgentStatusPill status="done" label={`${spans.length} Spans`} />}
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Spans", value: spans.length },
            { label: "Max depth", value: `L${maxDepth}` },
            { label: "Window", value: `${totalEnd}%` },
            { label: "Selected", value: selected?.cost ?? "—" },
          ]}
        />
      ) : null}

      <div className="grid gap-1">
        <div
          aria-hidden
          className="grid grid-cols-[minmax(6.5rem,9.5rem)_minmax(0,1fr)_3.2rem] items-center gap-2 px-2 pb-1 font-dotmatrix text-[0.6rem] text-muted-foreground tabular-nums"
        >
          <span>SPAN</span>
          <span className="flex justify-between border-b border-border/30 pb-0.5">
            <span>0%</span>
            <span>{Math.round(totalEnd / 2)}%</span>
            <span>{totalEnd}%</span>
          </span>
          <span className="text-right">COST</span>
        </div>

        {spans.map((span, index) => {
          const depth = span.depth ?? 0
          const leftPct = (Math.max(0, span.start) / totalEnd) * 100
          const widthPct = Math.max(4, (Math.max(1, span.duration) / totalEnd) * 100)
          const isSelected = selectedIdx === index

          return (
            <button
              key={`${span.label}-${index}`}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedIdx(index)}
              className={cn(
                "grid min-h-11 grid-cols-[minmax(6.5rem,9.5rem)_minmax(0,1fr)_3.2rem] items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
                isSelected ? "bg-muted/75 shadow-[var(--shadow-surface)]" : "hover:bg-muted/40",
              )}
            >
              <span
                className="truncate text-xs text-foreground"
                style={{ paddingLeft: `${depth * 10}px` }}
              >
                {span.label}
              </span>

              <span className="relative h-4 w-full rounded bg-muted/40">
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-0.5 bottom-0.5 rounded-[3px] transition-[width,left,background-color] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                    isSelected ? "bg-foreground" : "bg-foreground/65",
                  )}
                  style={{
                    left: `${leftPct}%`,
                    width: mounted ? `${widthPct}%` : "0%",
                    transitionDelay: `${Math.min(index * 30, 150)}ms`,
                  }}
                />
              </span>

              <span className="text-right font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                {span.cost ?? `${span.duration}%`}
              </span>
            </button>
          )
        })}
      </div>

      {selected ? (
        <div
          key={selectedIdx}
          className="s02-list-in flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2 font-dotmatrix text-xs"
        >
          <span className="truncate text-foreground">{selected.label}</span>
          <span className="text-muted-foreground tabular-nums">
            START {selected.start}% · DUR {selected.duration}% · DEPTH L{selected.depth ?? 0}
          </span>
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { TraceWaterfall }
export type { TraceSpan }
