import * as React from "react"
import {
  CoinsIcon as Coins,
  FlameIcon as Flame,
  LayersIcon as Stack,
  TimerIcon as Timer,
} from "@kumi/icons"

import { SegmentedControl } from "../segmented-control/segmented-control"
import { cn } from "@kumi/utils"

type AgentFlameMetric = "time" | "tokens" | "cost"

interface AgentFlameRow {
  label: string
  /** start offset as a 0–1 fraction of the run (values above 1 are read as percent) */
  start: number
  /** duration as a 0–1 fraction of the run (values above 1 are read as percent) */
  duration: number
  depth?: number
  /** self tokens spent in this frame */
  tokens?: number
  /** self cost in dollars spent in this frame */
  cost?: number
  /** wall-clock time for this frame; derived from totalDurationMs when omitted */
  elapsedMs?: number
  /** inlined frame (folded into its caller) — rendered at reduced opacity */
  inline?: boolean
  /** number of folded inline frames under this row */
  inlines?: number
}

interface AgentFlameNode extends Omit<AgentFlameRow, "start" | "duration"> {
  start?: number
  duration?: number
  children?: AgentFlameNode[]
}

const DEPTH_BARS = [
  "bg-brand text-brand-foreground",
  "bg-rx-teal text-background",
  "bg-rx-sky text-background",
  "bg-rx-violet text-background",
  "bg-rx-cyan text-background",
  "bg-rx-emerald text-background",
]

function toPercent(value: number): number {
  const pct = value <= 1 ? value * 100 : value
  return Math.min(100, Math.max(0, pct))
}

function toFraction(value: number): number {
  return toPercent(value) / 100
}

function formatDuration(ms: number): string {
  if (ms < 1000) return `${Math.round(ms)}ms`
  if (ms < 60_000) return `${(ms / 1000).toFixed(1).replace(/\.0$/, "")}s`
  const minutes = Math.floor(ms / 60_000)
  const seconds = Math.round((ms % 60_000) / 1000)
  return `${minutes}m ${String(seconds).padStart(2, "0")}s`
}

function formatTokens(tokens: number): string {
  if (tokens >= 1000) return `${(tokens / 1000).toFixed(1).replace(/\.0$/, "")}k`
  return `${Math.round(tokens)}`
}

function formatCost(cost: number): string {
  return `$${cost.toFixed(cost > 0 && cost < 0.1 ? 3 : 2)}`
}

function flattenNodes(nodes: AgentFlameNode[], depth = 0, parentStart = 0): AgentFlameRow[] {
  const rows: AgentFlameRow[] = []
  for (const node of nodes) {
    const start = node.start ?? parentStart
    rows.push({ ...node, start, duration: node.duration ?? 0, depth })
    if (node.children?.length) {
      rows.push(...flattenNodes(node.children, depth + 1, start))
    }
  }
  return rows
}

function AgentFlameGraph({
  rows: rowsProp,
  nodes,
  title = "Call stack",
  totalDurationMs,
  totalTokens,
  totalCost,
  metric,
  defaultMetric = "time",
  onMetricChange,
  className,
}: {
  rows?: AgentFlameRow[]
  nodes?: AgentFlameNode[]
  title?: string
  totalDurationMs?: number
  totalTokens?: number
  totalCost?: number
  metric?: AgentFlameMetric
  defaultMetric?: AgentFlameMetric
  onMetricChange?: (metric: AgentFlameMetric) => void
  className?: string
}) {
  const [internalMetric, setInternalMetric] = React.useState<AgentFlameMetric>(defaultMetric)
  const currentMetric = metric ?? internalMetric

  // Bars grow from zero once on mount; the global motion guard collapses the
  // tween for reduced-motion users while keeping the same end state.
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])

  const rows = React.useMemo<AgentFlameRow[]>(
    () => [...(rowsProp ?? []), ...(nodes ? flattenNodes(nodes) : [])],
    [rowsProp, nodes],
  )

  const resolvedTotalMs = React.useMemo(() => {
    if (totalDurationMs !== undefined) return totalDurationMs
    let best: number | undefined
    for (const row of rows) {
      const fraction = toFraction(row.duration)
      if (row.elapsedMs !== undefined && fraction > 0) {
        const estimate = row.elapsedMs / fraction
        if (best === undefined || estimate > best) best = estimate
      }
    }
    return best
  }, [rows, totalDurationMs])

  const maxEnd = rows.reduce((max, row) => Math.max(max, row.start + row.duration), 0)

  const tokensTotal = totalTokens ?? rows.reduce((sum, row) => sum + (row.tokens ?? 0), 0)
  const costTotal = totalCost ?? rows.reduce((sum, row) => sum + (row.cost ?? 0), 0)

  function metricText(row: AgentFlameRow): string {
    if (currentMetric === "tokens") {
      return row.tokens !== undefined ? `${formatTokens(row.tokens)} tok` : "—"
    }
    if (currentMetric === "cost") {
      return row.cost !== undefined ? formatCost(row.cost) : "—"
    }
    const ms = row.elapsedMs ?? (resolvedTotalMs !== undefined ? toFraction(row.duration) * resolvedTotalMs : undefined)
    return ms !== undefined ? formatDuration(ms) : `${Math.round(toPercent(row.duration))}%`
  }

  const headerTotal =
    currentMetric === "tokens"
      ? `${formatTokens(tokensTotal)} TOKENS`
      : currentMetric === "cost"
        ? `${formatCost(costTotal)} TOTAL`
        : resolvedTotalMs !== undefined
          ? formatDuration(resolvedTotalMs)
          : `${Math.round(toPercent(maxEnd))}% OF RUN`

  function selectMetric(next: string) {
    const nextMetric = next as AgentFlameMetric
    if (metric === undefined) setInternalMetric(nextMetric)
    onMetricChange?.(nextMetric)
  }

  return (
    <div
      data-slot="agent-flame-graph"
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-baseline gap-2">
          <Flame weight="light" className="size-4 shrink-0 self-center text-brand" aria-hidden />
          <p className="text-sm font-normal text-foreground">{title}</p>
          <p
            key={`${currentMetric}-${headerTotal}`}
            className="s02-pop-in font-dotmatrix text-xs text-muted-foreground tabular-nums motion-reduce:animate-none"
          >
            {headerTotal}
          </p>
        </div>
        <SegmentedControl
          size="sm"
          value={currentMetric}
          onValueChange={selectMetric}
          options={[
            {
              value: "time",
              label: "Time",
              icon: <Timer weight="light" className="size-3.5" aria-hidden />,
            },
            {
              value: "tokens",
              label: "Tokens",
              icon: <Stack weight="light" className="size-3.5" aria-hidden />,
            },
            {
              value: "cost",
              label: "Cost",
              icon: <Coins weight="light" className="size-3.5" aria-hidden />,
            },
          ]}
        />
      </div>

      {rows.length === 0 ? (
        <p className="s02-pop-in text-sm font-normal text-muted-foreground">
          No spans recorded for this run yet.
        </p>
      ) : (
        <div className="s02-list-in grid gap-1">
          {rows.map((row, index) => {
            const depth = row.depth ?? 0
            const pct = toPercent(row.duration)
            const left = toPercent(row.start)
            const width = Math.max(1.5, Math.min(100 - left, pct))
            const text = metricText(row)
            return (
              <div
                key={`${row.label}-${index}`}
                data-depth={depth}
                className="group flex items-center gap-3 rounded-lg px-2 py-1 transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted/60"
              >
                <span
                  className="flex w-28 shrink-0 items-center gap-1.5 truncate font-dotmatrix text-xs text-muted-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover:text-foreground sm:w-44"
                  style={{ paddingLeft: `${depth * 14}px` }}
                >
                  <span className="min-w-0 truncate">{row.label}</span>
                  {row.inline || row.inlines ? (
                    <span className="shrink-0 rounded-md bg-muted px-1 py-px text-[0.6rem] text-muted-foreground">
                      {row.inlines ? `×${row.inlines} inline` : "inline"}
                    </span>
                  ) : null}
                </span>
                <div className="relative h-5 min-w-0 flex-1 rounded-md bg-muted/40">
                  <div
                    title={`${row.label} · ${text} · ${Math.round(pct)}% of run`}
                    data-grown={mounted || undefined}
                    className={cn(
                      "absolute top-1/2 flex h-4 -translate-y-1/2 items-center overflow-hidden rounded-md transition-[width,left,opacity] duration-500 ease-[var(--ease-smooth)]",
                      DEPTH_BARS[depth % DEPTH_BARS.length],
                      row.inline && "opacity-60",
                    )}
                    style={{
                      left: `${left}%`,
                      width: mounted ? `${width}%` : "0%",
                      transitionDelay: `${Math.min(index * 30, 300)}ms`,
                    }}
                  >
                    {width >= 16 ? (
                      <span className="truncate px-2 font-dotmatrix text-[0.65rem]">{row.label}</span>
                    ) : null}
                  </div>
                </div>
                <span className="w-12 shrink-0 text-right font-dotmatrix text-xs text-muted-foreground tabular-nums sm:w-16">
                  {text}
                </span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export { AgentFlameGraph }
export type { AgentFlameMetric, AgentFlameNode, AgentFlameRow }
