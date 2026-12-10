import * as React from "react"
import { Pulse } from "@phosphor-icons/react"

import { AgentStatusPill, AgentSurfaceHeader } from "../agent-ui"
import { cn } from "@kumi/utils"
import { runTraceVariants, type RunTraceVariantProps } from "./run-trace.variants"
import type { RunTraceProps, RunTraceSpan, RunTraceTone } from "./run-trace.types"

const TONE_BAR: Record<RunTraceTone, string> = {
  mono: "bg-foreground",
  sky: "bg-rx-sky",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
  violet: "bg-rx-violet",
  cyan: "bg-rx-cyan",
  orange: "bg-rx-orange",
}

function RunTrace({
  spans = [],
  title = "Run trace",
  subtitle,
  onSelect,
  className,
  variant,
  size,
  ...props
}: RunTraceProps & RunTraceVariantProps) {
  const [selectedIdx, setSelectedIdx] = React.useState(0)
  const selected: RunTraceSpan | undefined = spans[Math.min(selectedIdx, Math.max(0, spans.length - 1))]
  const total = Math.max(
    100,
    ...spans.map((span) => Math.max(0, span.start) + Math.max(1, span.duration)),
  )

  return (
    <section
      data-slot="run-trace"
      aria-label={title}
      className={cn(runTraceVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        icon={<Pulse size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={<AgentStatusPill status="done" label={`${spans.length} SPAN${spans.length === 1 ? "" : "S"}`} />}
      />

      {spans.length > 0 ? (
        <>
          <div
            aria-hidden
            className="grid grid-cols-[minmax(5.5rem,8rem)_minmax(0,1fr)_2.8rem] items-center gap-2 px-2 font-dotmatrix text-[0.6rem] text-muted-foreground tabular-nums sm:grid-cols-[minmax(7rem,10rem)_minmax(0,1fr)_3.4rem]"
          >
            <span>SPAN</span>
            <span className="flex justify-between border-b border-border/30 pb-0.5">
              <span>0%</span>
              <span>{Math.round(total / 2)}%</span>
              <span>END</span>
            </span>
            <span className="text-right">META</span>
          </div>

          <div className="grid gap-1">
            {spans.map((span, index) => {
              const left = Math.min(96, Math.max(0, (Math.max(0, span.start) / total) * 100))
              const width = Math.max(3, Math.min(100 - left, (Math.max(1, span.duration) / total) * 100))
              const isSelected = selected === span
              return (
                <button
                  key={span.id ?? `${span.label}-${index}`}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`${span.label}, starts ${span.start} percent, lasts ${span.duration} percent`}
                  onClick={() => {
                    setSelectedIdx(index)
                    onSelect?.(span, index)
                  }}
                  className={cn(
                    "grid min-h-9 grid-cols-[minmax(5.5rem,8rem)_minmax(0,1fr)_2.8rem] items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-colors duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:grid-cols-[minmax(7rem,10rem)_minmax(0,1fr)_3.4rem]",
                    isSelected ? "bg-muted/75 shadow-[var(--shadow-surface)]" : "hover:bg-muted/40",
                  )}
                >
                  <span
                    className="truncate text-xs font-normal text-foreground"
                    style={{ paddingLeft: `${(span.depth ?? 0) * 10}px` }}
                  >
                    {span.label}
                  </span>
                  <span className="relative h-4 w-full min-w-0 rounded bg-muted/40">
                    <span
                      aria-hidden
                      className={cn(
                        "absolute top-0.5 bottom-0.5 min-w-1 rounded-[3px] transition-opacity duration-200 ease-[var(--ease-snappy)]",
                        TONE_BAR[span.tone ?? "mono"],
                        !isSelected && "opacity-55",
                      )}
                      style={{ left: `${left}%`, width: `${width}%` }}
                    />
                  </span>
                  <span className="truncate text-right font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {span.meta ?? `${span.duration}%`}
                  </span>
                </button>
              )
            })}
          </div>

          {selected ? (
            <div
              aria-live="polite"
              className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-lg bg-muted/40 px-3 py-2 font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums"
            >
              <span className="truncate text-foreground">{selected.label}</span>
              <span>
                START {selected.start}% · DUR {selected.duration}% · DEPTH L{selected.depth ?? 0}
              </span>
            </div>
          ) : null}
        </>
      ) : (
        <p className="rounded-lg bg-muted/40 px-3 py-2.5 text-sm font-normal text-muted-foreground">
          No spans captured for this run yet.
        </p>
      )}
    </section>
  )
}

export { RunTrace }
