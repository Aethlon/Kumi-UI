import type * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cva, type VariantProps } from "class-variance-authority"
import { ChartBarIcon as ChartBar, ZapIcon as Lightning } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"

export const modelMetricsVariants = cva(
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

export type ModelMetricsVariantProps = VariantProps<typeof modelMetricsVariants>

export interface ModelMetricsEntry {
  id: string
  label: string
  provider?: string
  /** Quality score, 0–100. */
  quality: number
  latencyMs?: number
  costPer1M?: number
  /** Output throughput in tokens per second. */
  tokensPerSecond?: number
  uptimePercent?: number
}

export interface ModelMetricsProps extends React.HTMLAttributes<HTMLDivElement> {
  entries: ModelMetricsEntry[]
  title?: string
  /** Mark the highest-quality entry with a "Top quality" badge. Defaults to true. */
  highlightBest?: boolean
}

function clampPercent(value: number) {
  return Math.min(100, Math.max(0, value))
}

function ModelMetrics({
  entries,
  title = "Model metrics",
  highlightBest = true,
  variant,
  size,
  className,
  ...props
}: ModelMetricsProps & ModelMetricsVariantProps) {
  const bestQuality = entries.length ? Math.max(...entries.map((e) => clampPercent(e.quality))) : 0
  const fastestLatency = entries.length
    ? Math.min(...entries.map((e) => e.latencyMs ?? Number.POSITIVE_INFINITY))
    : Number.POSITIVE_INFINITY

  return (
    <div data-slot="model-metrics" className={cn(modelMetricsVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <ChartBar size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums" aria-live="polite">
          {entries.length} MODELS
        </span>
      </div>

      {entries.length === 0 ? (
        <p className="s02-pop-in py-2 text-sm font-normal text-muted-foreground [animation-duration:var(--duration-menu)]">
          No model metrics yet.
        </p>
      ) : (
        <ul className="s02-list-in grid gap-2.5 sm:grid-cols-2">
          {entries.map((entry) => {
            const quality = clampPercent(entry.quality)
            const isBest = highlightBest && quality === bestQuality && bestQuality > 0
            const isFastest =
              entry.latencyMs !== undefined && entry.latencyMs === fastestLatency && entries.length > 1
            return (
              <li
                key={entry.id}
                data-best-quality={isBest || undefined}
                className="grid content-start gap-2 rounded-lg border border-border/35 bg-background p-3 transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] hover:border-border/60 hover:bg-muted/20 motion-reduce:transition-none"
              >
                <div className="flex min-w-0 items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-normal text-foreground">{entry.label}</p>
                    {entry.provider ? (
                      <p className="truncate text-xs font-normal text-muted-foreground">{entry.provider}</p>
                    ) : null}
                  </div>
                  {isBest ? (
                    <Badge variant="outline" className="s02-check-pop shrink-0">
                      <span className="font-dotmatrix text-rx-emerald">TOP QUALITY</span>
                    </Badge>
                  ) : null}
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-normal text-muted-foreground">Quality</span>
                    <span className="font-dotmatrix text-xs tabular-nums text-foreground">
                      <span
                        key={Math.round(quality)}
                        className="s02-pop-in inline-block [animation-duration:var(--duration-micro)]"
                      >
                        {Math.round(quality)}
                      </span>
                      <span className="text-muted-foreground/60">/100</span>
                    </span>
                  </div>
                  <ProgressPrimitive.Root
                    role="meter"
                    value={quality}
                    min={0}
                    max={100}
                    aria-label={`${entry.label} quality`}
                    aria-valuetext={`${entry.label} quality ${Math.round(quality)} of 100`}
                    className="mt-1 w-full [&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)] motion-reduce:[&_[data-slot=progress-indicator]]:transition-none"
                  >
                    <ProgressTrack className="h-1.5">
                      <ProgressIndicator
                        className="bg-brand motion-reduce:transition-none [&>span]:hidden"
                      />
                    </ProgressTrack>
                  </ProgressPrimitive.Root>
                </div>

                <dl className="grid grid-cols-3 gap-2">
                  <div className="min-w-0">
                    <dt className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">Latency</dt>
                    <dd
                      className={cn(
                        "mt-0.5 inline-flex items-center gap-1 truncate font-dotmatrix text-xs tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                        isFastest ? "text-rx-emerald" : "text-foreground",
                      )}
                    >
                      <Lightning size={12} weight="light" aria-hidden />
                      {entry.latencyMs !== undefined ? `${entry.latencyMs.toLocaleString("en-US")}MS` : "—"}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">Cost/1M</dt>
                    <dd className="mt-0.5 truncate font-dotmatrix text-xs tabular-nums text-foreground">
                      {entry.costPer1M !== undefined ? `$${entry.costPer1M.toFixed(2)}` : "—"}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">Tok/s</dt>
                    <dd className="mt-0.5 truncate font-dotmatrix text-xs tabular-nums text-foreground">
                      {entry.tokensPerSecond !== undefined ? Math.round(entry.tokensPerSecond) : "—"}
                    </dd>
                  </div>
                </dl>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { ModelMetrics }
