import type * as React from "react"
import { useState } from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { CrosshairIcon as Crosshair } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"

export const thresholdPanelVariants = cva(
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

export type ThresholdPanelVariantProps = VariantProps<typeof thresholdPanelVariants>

export type ThresholdPanelOperator = "above" | "below"
export type ThresholdPanelState = "ok" | "warning" | "breached"
export type ThresholdPanelFilter = "all" | "breaching" | "ok"

export interface ThresholdPanelItem {
  id: string
  label: string
  value: number
  threshold: number
  unit?: string
  operator?: ThresholdPanelOperator
  decimals?: number
}

export interface ThresholdPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  items?: ThresholdPanelItem[]
  filter?: ThresholdPanelFilter
  defaultFilter?: ThresholdPanelFilter
  onFilterChange?: (filter: ThresholdPanelFilter) => void
}

const DEFAULT_ITEMS: ThresholdPanelItem[] = [
  { id: "latency", label: "p95 latency", value: 842, threshold: 800, unit: "ms", operator: "above" },
  { id: "errors", label: "error rate", value: 2.4, threshold: 2, unit: "%", operator: "above", decimals: 1 },
  { id: "cpu", label: "CPU util", value: 61, threshold: 85, unit: "%", operator: "above" },
  { id: "cache", label: "cache hit rate", value: 88, threshold: 90, unit: "%", operator: "below", decimals: 0 },
  { id: "queue", label: "queue depth", value: 214, threshold: 500, operator: "above" },
]

const FILTERS: { value: ThresholdPanelFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "breaching", label: "Breaching" },
  { value: "ok", label: "OK" },
]

const STATE_LABEL: Record<ThresholdPanelState, string> = {
  ok: "OK",
  warning: "NEAR LIMIT",
  breached: "BREACHED",
}

const STATE_CLASS: Record<ThresholdPanelState, string> = {
  ok: "text-rx-emerald",
  warning: "text-rx-amber",
  breached: "text-rx-rose",
}

const FILL_CLASS: Record<ThresholdPanelState, string> = {
  ok: "bg-brand",
  warning: "bg-rx-amber",
  breached: "bg-rx-rose",
}

function deriveState(item: ThresholdPanelItem): ThresholdPanelState {
  const operator = item.operator ?? "above"
  const band = Math.abs(item.threshold) * 0.1
  if (operator === "above") {
    if (item.value >= item.threshold) return "breached"
    if (band > 0 && item.value >= item.threshold - band) return "warning"
    return "ok"
  }
  if (item.value <= item.threshold) return "breached"
  if (band > 0 && item.value <= item.threshold + band) return "warning"
  return "ok"
}

const CHIP =
  "inline-flex min-h-11 items-center rounded-lg border border-border/35 px-2.5 text-xs font-normal transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"

function ThresholdPanel({
  title = "Thresholds",
  items = DEFAULT_ITEMS,
  filter,
  defaultFilter = "all",
  onFilterChange,
  variant,
  size,
  className,
  ...props
}: ThresholdPanelProps & ThresholdPanelVariantProps) {
  const [internalFilter, setInternalFilter] = useState<ThresholdPanelFilter>(defaultFilter)
  const activeFilter = filter ?? internalFilter

  const select = (next: ThresholdPanelFilter) => {
    if (filter === undefined) setInternalFilter(next)
    onFilterChange?.(next)
  }

  const breachingCount = items.filter((item) => deriveState(item) === "breached").length
  const visible = items.filter((item) => {
    const s = deriveState(item)
    if (activeFilter === "all") return true
    if (activeFilter === "breaching") return s === "breached" || s === "warning"
    return s === "ok"
  })

  return (
    <div
      data-slot="threshold-panel"
      data-filter={activeFilter}
      className={cn(thresholdPanelVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Crosshair size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <p
          key={breachingCount}
          className={cn(
            "shrink-0 font-dotmatrix text-xs whitespace-nowrap tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-safe:animate-[s02-pop-in_200ms_var(--ease-smooth)] motion-reduce:transition-none motion-reduce:animate-none",
            breachingCount > 0 ? "text-rx-rose" : "text-muted-foreground",
          )}
        >
          {breachingCount} BREACHING
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter thresholds">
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
          {items.length === 0 ? "No thresholds configured yet." : "Nothing matches this filter."}
        </p>
      ) : (
        <ul
          key={activeFilter}
          className="s02-list-in divide-y divide-border/35 rounded-lg border border-border/35 bg-muted/20"
        >
          {visible.map((item) => {
            const state = deriveState(item)
            const decimals = item.decimals ?? 0
            const pad = Math.max(Math.abs(item.threshold) * 0.4, Math.abs(item.value) * 0.1, 1)
            const min = Math.min(item.value, item.threshold) - pad
            const max = Math.max(item.value, item.threshold) + pad
            const span = max - min || 1
            const thresholdPct = Math.min(100, Math.max(0, ((item.threshold - min) / span) * 100))
            const unitSuffix = item.unit ? ` ${item.unit}` : ""
            return (
              <li key={item.id} data-item={item.id} data-state={state} className="flex flex-col gap-1.5 px-3 py-2.5">
                <div className="flex min-w-0 items-baseline justify-between gap-3">
                  <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{item.label}</span>
                  <span className="shrink-0 font-dotmatrix text-sm whitespace-nowrap text-foreground tabular-nums">
                    {item.value.toFixed(decimals)}
                    {item.unit ? <span className="text-xs text-muted-foreground"> {item.unit}</span> : null}
                  </span>
                </div>
                <ProgressPrimitive.Root
                  role="meter"
                  value={Math.min(max, Math.max(min, item.value))}
                  min={min}
                  max={max}
                  aria-label={item.label}
                  aria-valuetext={`${item.value.toFixed(decimals)}${unitSuffix} against a limit of ${item.threshold.toFixed(decimals)}${unitSuffix}, ${STATE_LABEL[state].toLowerCase()}`}
                  className="w-full"
                >
                  <ProgressTrack className="h-1.5">
                    <ProgressIndicator
                      className={cn(
                        FILL_CLASS[state],
                        "duration-[400ms] motion-reduce:transition-none [&>span]:hidden",
                      )}
                    />
                    <span
                      aria-hidden
                      className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-foreground/80 transition-[left] duration-[400ms] ease-[var(--ease-smooth)] motion-reduce:transition-none"
                      style={{ left: `${thresholdPct}%` }}
                    />
                  </ProgressTrack>
                </ProgressPrimitive.Root>
                <div className="flex min-w-0 items-baseline justify-between gap-3">
                  <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                    LIMIT {item.threshold.toFixed(decimals)}
                    {item.unit ? ` ${item.unit.toUpperCase()}` : ""}
                  </span>
                  <span
                    key={state}
                    className={cn(
                      "font-dotmatrix text-xs whitespace-nowrap tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-safe:animate-[s02-pop-in_200ms_var(--ease-snappy)] motion-reduce:transition-none motion-reduce:animate-none",
                      STATE_CLASS[state],
                    )}
                  >
                    {STATE_LABEL[state]}
                  </span>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { ThresholdPanel }
