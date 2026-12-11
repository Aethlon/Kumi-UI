import * as React from "react"
import { ActivityIcon as Pulse } from "@kumi/icons"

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
  const [ready, setReady] = React.useState(false)
  const selected: RunTraceSpan | undefined = spans[Math.min(selectedIdx, Math.max(0, spans.length - 1))]
  const total = Math.max(
    100,
    ...spans.map((span) => Math.max(0, span.start) + Math.max(1, span.duration)),
  )

  // Bars grow from zero once on mount; the last selection stays readable
  // while the detail row collapses on exit.
  React.useEffect(() => {
    setReady(true)
  }, [])
  const lastSelected = React.useRef<RunTraceSpan | undefined>(selected)
  if (selected) lastSelected.current = selected
  const detail = selected ?? lastSelected.current

  return (
    <section
      data-slot="run-trace"
      data-ready={ready ? "" : undefined}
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

          <div className="s02-list-in grid gap-1">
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
                    "grid min-h-9 grid-cols-[minmax(5.5rem,8rem)_minmax(0,1fr)_2.8rem] items-center gap-2 rounded-lg px-2 py-1.5 text-left transition-[background-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.995] max-sm:min-h-11 sm:grid-cols-[minmax(7rem,10rem)_minmax(0,1fr)_3.4rem]",
                    isSelected ? "bg-muted/75 shadow-[var(--shadow-surface)]" : "hover:bg-muted/40",
                  )}
                >
                  <span
                    className="truncate text-xs font-normal text-foreground"
                    style={{ paddingLeft: `${(span.depth ?? 0) * 10}px` }}
                  >
                    {span.label}
                  </span>
                  <span className="relative h-4 w-full min-w-0 overflow-hidden rounded bg-muted/40">
                    <span
                      aria-hidden
                      className={cn(
                        "absolute top-0.5 bottom-0.5 min-w-1 origin-left rounded-[3px] transition-[transform,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none motion-reduce:[transition-delay:0ms]",
                        TONE_BAR[span.tone ?? "mono"],
                        !isSelected && "opacity-55",
                      )}
                      style={{
                        left: `${left}%`,
                        width: `${width}%`,
                        transform: ready ? "scaleX(1)" : "scaleX(0)",
                        transitionDelay: ready ? `${Math.min(index, 9) * 30}ms` : "0ms",
                      }}
                    />
                  </span>
                  <span className="truncate text-right font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    <span
                      key={span.meta ?? `${span.duration}%`}
                      className="inline-block motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
                    >
                      {span.meta ?? `${span.duration}%`}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>
        </>
      ) : (
        <p className="rounded-lg bg-muted/40 px-3 py-2.5 text-sm font-normal text-muted-foreground motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none">
          No spans captured for this run yet.
        </p>
      )}

      <div
        data-slot="run-trace-detail"
        data-open={selected ? "" : undefined}
        aria-hidden={!selected}
        inert={!selected}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          selected ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {detail ? (
            <div
              key={`${detail.label}-${detail.start}`}
              aria-live="polite"
              className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 rounded-lg bg-muted/40 px-3 py-2 font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums motion-safe:animate-[s02-item-in_220ms_var(--ease-snappy)_both] motion-reduce:animate-none"
            >
              <span className="flex min-w-0 items-center gap-1.5">
                <span
                  aria-hidden
                  className={cn("size-1.5 shrink-0 rounded-full", TONE_BAR[detail.tone ?? "mono"])}
                />
                <span className="truncate text-foreground">{detail.label}</span>
              </span>
              <span>
                START {detail.start}% · DUR {detail.duration}% · DEPTH L{detail.depth ?? 0}
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}

export { RunTrace }
