import * as React from "react"

import { cn } from "@kumi/utils"

interface CriticalPathSpan {
  label: string
  /** start as a 0–1 fraction of the run window (values above 1 are read as percent) */
  start: number
  /** duration as a 0–1 fraction of the run window (values above 1 are read as percent) */
  duration: number
  critical?: boolean
}

interface CriticalPathLane {
  agent: string
  spans: CriticalPathSpan[]
}

type CriticalPathItem = CriticalPathSpan

const DEFAULT_RULER = ["0%", "25%", "50%", "75%", "100%"]

function toPercent(value: number): number {
  const pct = value <= 1 ? value * 100 : value
  if (!Number.isFinite(pct)) return 0
  return Math.min(100, Math.max(0, pct))
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function formatDuration(duration: string | number | undefined, fallback: string) {
  if (typeof duration === "string" && duration.trim()) return duration
  if (typeof duration === "number" && Number.isFinite(duration))
    return `${duration}s`
  return fallback
}

function CriticalPath({
  lanes,
  title = "Agent run",
  duration,
  ruler = DEFAULT_RULER,
  className,
}: {
  lanes: CriticalPathLane[]
  title?: string
  /** total critical-path duration label, e.g. "1m 24s"; derived as a share of the run when omitted */
  duration?: string | number
  /** mono tick labels, spaced evenly across the window */
  ruler?: string[]
  className?: string
}) {
  const criticalPoints: {
    label: string
    laneIndex: number
    startPct: number
    endPct: number
    centerPct: number
  }[] = []

  lanes.forEach((lane, laneIndex) => {
    for (const span of lane.spans) {
      if (!span.critical) continue
      const startPct = toPercent(span.start)
      const widthPct = Math.max(0, toPercent(span.duration))
      const endPct = Math.min(100, startPct + widthPct)
      criticalPoints.push({
        label: span.label,
        laneIndex,
        startPct,
        endPct,
        centerPct: startPct + (endPct - startPct) / 2,
      })
    }
  })

  criticalPoints.sort(
    (a, b) => a.startPct - b.startPct || a.laneIndex - b.laneIndex,
  )

  const derivedDuration =
    criticalPoints.length > 0
      ? `${Math.round(
          Math.max(...criticalPoints.map((point) => point.endPct)) -
            Math.min(...criticalPoints.map((point) => point.startPct)),
        )}% OF RUN`
      : "—"

  const durationLabel = formatDuration(duration, derivedDuration)

  /* Bars grow once on mount, staggered within the 300ms chart budget. */
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    setMounted(true)
  }, [])

  const connectorPoints = criticalPoints
    .map((point) => {
      const y =
        lanes.length > 0 ? ((point.laneIndex + 0.5) / lanes.length) * 100 : 50
      return `${point.centerPct},${y}`
    })
    .join(" ")

  return (
    <section
      data-slot="critical-path"
      aria-label={title}
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {lanes.length} {lanes.length === 1 ? "AGENT" : "AGENTS"} ·{" "}
          {criticalPoints.length} CRITICAL
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3" aria-hidden>
          <span className="w-36 shrink-0 sm:w-44" />
          <div className="relative flex flex-1 justify-between font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
            {ruler.map((tick, index) => (
              <span
                key={`${tick}-${index}`}
                className={cn(
                  index === ruler.length - 1 && "text-foreground",
                  index > 0 && index < ruler.length - 1 && "hidden sm:block",
                )}
              >
                {tick}
              </span>
            ))}
          </div>
        </div>

        {lanes.length === 0 ? (
          <p className="py-2 text-sm font-normal text-muted-foreground">
            No spans yet.
          </p>
        ) : (
          <div className="flex gap-3">
            <div className="flex w-36 shrink-0 flex-col sm:w-44">
              {lanes.map((lane, laneIndex) => (
                <div key={`${lane.agent}-${laneIndex}`} className="flex h-10 items-center gap-2.5">
                  <span
                    aria-hidden
                    className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted font-dotmatrix text-xs text-foreground"
                  >
                    {initials(lane.agent)}
                  </span>
                  <span className="min-w-0 truncate text-sm font-normal text-foreground">
                    {lane.agent}
                  </span>
                </div>
              ))}
            </div>

            <div className="relative min-w-0 flex-1">
              {lanes.map((lane, laneIndex) => (
                <div key={`${lane.agent}-track-${laneIndex}`} className="flex h-10 items-center">
                  <div
                    role="img"
                    aria-label={`${lane.agent}: ${lane.spans
                      .map((span) => span.label)
                      .join(", ")}`}
                    className="relative h-6 w-full rounded-md bg-muted/40"
                  >
                    {lane.spans.map((span, spanIndex) => {
                      const left = toPercent(span.start)
                      const width = Math.max(
                        1.5,
                        Math.min(100 - left, toPercent(span.duration)),
                      )
                      return (
                        <div
                          key={`${span.label}-${spanIndex}`}
                          title={`${span.label}${span.critical ? " · critical" : ""} · ${Math.round(
                            toPercent(span.duration),
                          )}% of run`}
                          data-critical={span.critical || undefined}
                          className={cn(
                            "absolute top-1/2 flex h-4 -translate-y-1/2 items-center overflow-hidden rounded-full transition-[width,opacity] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                            span.critical
                              ? "bg-brand text-brand-foreground"
                              : "bg-muted-foreground/25 text-muted-foreground",
                          )}
                          style={{
                            left: `${left}%`,
                            width: mounted ? `${width}%` : "0%",
                            transitionDelay: `${Math.min(240, (laneIndex * 2 + spanIndex) * 40)}ms`,
                          }}
                        >
                          {width >= 16 ? (
                            <span className="truncate px-2 font-dotmatrix text-[0.65rem]">
                              {span.label}
                            </span>
                          ) : null}
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}

              {criticalPoints.length >= 2 ? (
                <svg
                  aria-hidden
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <polyline
                    points={connectorPoints}
                    fill="none"
                    stroke="var(--brand)"
                    strokeWidth={1.5}
                    strokeDasharray="4 3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                    opacity={0.9}
                  />
                </svg>
              ) : null}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <p className="flex items-center gap-2 font-dotmatrix text-[0.65rem] tracking-widest text-foreground uppercase">
          <span aria-hidden className="size-2 shrink-0 rounded-full bg-brand" />
          {`CRITICAL PATH / ${durationLabel}`}
        </p>
        <p className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          {criticalPoints.length} CRITICAL{" "}
          {criticalPoints.length === 1 ? "SPAN" : "SPANS"}
        </p>
      </div>
    </section>
  )
}

export { CriticalPath }
export type { CriticalPathItem, CriticalPathLane, CriticalPathSpan }
