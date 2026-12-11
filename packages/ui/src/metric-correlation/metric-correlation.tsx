import type * as React from "react"
import { useState } from "react"
import { GraphIcon as Graph } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"

export const metricCorrelationVariants = cva(
  "flex w-full max-w-xl flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-2 text-xs",
        default: "",
        lg: "gap-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type MetricCorrelationVariantProps = VariantProps<typeof metricCorrelationVariants>

export type MetricCorrelationFilter = "all" | "strong" | "positive" | "negative"

export interface MetricCorrelationPair {
  id: string
  left: string
  right: string
  /** Pearson-style coefficient in [-1, 1]. */
  r: number
  /** Optional sample-size caption, e.g. "N=1,240". */
  samples?: string
}

export interface MetricCorrelationProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  pairs?: MetricCorrelationPair[]
  /** Controlled filter. Omit for uncontrolled (see defaultFilter). */
  filter?: MetricCorrelationFilter
  defaultFilter?: MetricCorrelationFilter
  onFilterChange?: (filter: MetricCorrelationFilter) => void
}

const DEFAULT_PAIRS: MetricCorrelationPair[] = [
  { id: "latency-errors", left: "p95 latency", right: "error rate", r: 0.84, samples: "N=1,240" },
  { id: "throughput-cpu", left: "throughput", right: "CPU util", r: 0.71, samples: "N=1,240" },
  { id: "cache-latency", left: "cache hit rate", right: "p95 latency", r: -0.63, samples: "N=860" },
  { id: "queue-throughput", left: "queue depth", right: "throughput", r: -0.47, samples: "N=1,102" },
  { id: "requests-size", left: "requests", right: "response size", r: 0.28, samples: "N=640" },
]

const FILTERS: { value: MetricCorrelationFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "strong", label: "Strong" },
  { value: "positive", label: "Positive" },
  { value: "negative", label: "Negative" },
]

function clampR(r: number) {
  return Math.min(1, Math.max(-1, r))
}

function strengthOf(r: number) {
  const a = Math.abs(r)
  if (a >= 0.7) return "Strong"
  if (a >= 0.4) return "Moderate"
  return "Weak"
}

function matches(pair: MetricCorrelationPair, filter: MetricCorrelationFilter) {
  if (filter === "all") return true
  if (filter === "strong") return Math.abs(clampR(pair.r)) >= 0.7
  if (filter === "positive") return pair.r > 0
  return pair.r < 0
}

const CHIP =
  "inline-flex min-h-11 items-center rounded-lg border border-border/35 px-3 text-xs font-normal transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"

function MetricCorrelation({
  title = "Metric correlation",
  pairs = DEFAULT_PAIRS,
  filter,
  defaultFilter = "all",
  onFilterChange,
  variant,
  size,
  className,
  ...props
}: MetricCorrelationProps & MetricCorrelationVariantProps) {
  const [internalFilter, setInternalFilter] = useState<MetricCorrelationFilter>(defaultFilter)
  const activeFilter = filter ?? internalFilter
  const visible = pairs.filter((pair) => matches(pair, activeFilter))

  const select = (next: MetricCorrelationFilter) => {
    if (filter === undefined) setInternalFilter(next)
    onFilterChange?.(next)
  }

  return (
    <div
      data-slot="metric-correlation"
      data-filter={activeFilter}
      className={cn(metricCorrelationVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Graph size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <p
          aria-live="polite"
          className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums"
        >
          {visible.length} OF {pairs.length} PAIRS
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter pairs">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={activeFilter === f.value}
            onClick={() => select(f.value)}
            className={cn(
              CHIP,
              activeFilter === f.value
                ? "border-transparent bg-foreground text-background"
                : "bg-transparent text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-lg border border-border/35 bg-muted/30 px-3 py-5 text-center text-sm font-normal text-muted-foreground">
          No pairs match this filter.
        </p>
      ) : (
        <ul key={activeFilter} className="flex flex-col gap-2 motion-safe:s02-list-in">
          {visible.map((pair) => {
            const r = clampR(pair.r)
            const strength = strengthOf(r)
            const magnitude = Math.abs(r)
            return (
              <li
                key={pair.id}
                data-pair={pair.id}
                className="flex flex-col gap-2 rounded-lg border border-border/35 bg-muted/30 p-3"
              >
                <div className="flex min-w-0 items-baseline gap-2">
                  <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{pair.left}</span>
                  <span aria-hidden className="shrink-0 text-muted-foreground">
                    ↔
                  </span>
                  <span className="min-w-0 flex-1 truncate text-right text-sm font-normal text-foreground">
                    {pair.right}
                  </span>
                  <span className="shrink-0 font-dotmatrix text-sm whitespace-nowrap tabular-nums text-foreground">
                    {r > 0 ? "+" : ""}
                    {r.toFixed(2)}
                  </span>
                </div>
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    role="meter"
                    aria-label={`Correlation between ${pair.left} and ${pair.right}`}
                    aria-valuemin={-1}
                    aria-valuemax={1}
                    aria-valuenow={r}
                    aria-valuetext={`r ${r > 0 ? "+" : ""}${r.toFixed(2)}, ${strength.toLowerCase()} ${r < 0 ? "negative" : "positive"} correlation`}
                    className="relative h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-muted"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-foreground/40"
                    />
                    <span
                      aria-hidden
                      className={cn(
                        "absolute inset-y-0 transition-[left,width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                        r < 0 ? "bg-rx-violet" : "bg-brand",
                        magnitude < 0.4 && "opacity-50",
                      )}
                      style={
                        r >= 0
                          ? { left: "50%", width: `${magnitude * 50}%` }
                          : { left: `${(1 - magnitude) * 50}%`, width: `${magnitude * 50}%` }
                      }
                    />
                  </div>
                  <Badge variant="outline" className="shrink-0">
                    {strength}
                  </Badge>
                  {pair.samples ? (
                    <span className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                      {pair.samples}
                    </span>
                  ) : null}
                </div>
              </li>
            )
          })}
        </ul>
      )}
      <p className="text-xs font-normal text-muted-foreground">
        Bars run from the centre: right is positive, left is negative. Length is |r|, up to 1.00.
      </p>
    </div>
  )
}

export { MetricCorrelation }
