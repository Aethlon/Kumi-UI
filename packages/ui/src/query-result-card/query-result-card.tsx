import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { ListNumbersIcon as ListNumbers } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { ProgressIndicator, ProgressTrack } from "../progress/progress"
import {
  queryResultCardVariants,
  type QueryResultCardVariantProps,
} from "./query-result-card.variants"
import type { QueryResultCardProps } from "./query-result-card.types"

const CONFIDENCE_TONE = {
  high: { fill: "bg-rx-emerald", text: "text-rx-emerald" },
  medium: { fill: "bg-rx-amber", text: "text-rx-amber" },
  low: { fill: "bg-rx-rose", text: "text-rx-rose" },
} as const

function toneFor(confidence: number) {
  if (confidence >= 0.8) return CONFIDENCE_TONE.high
  if (confidence >= 0.5) return CONFIDENCE_TONE.medium
  return CONFIDENCE_TONE.low
}

function formatValue(value: number | string) {
  return typeof value === "number" ? value.toLocaleString("en-US") : value
}

function QueryResultCard({
  className,
  variant,
  size,
  rows,
  heading = "Query results",
  query,
  footerCaption,
  emptyMessage = "No rows matched this query.",
  ...props
}: QueryResultCardProps & QueryResultCardVariantProps) {
  const averageConfidence =
    rows.length === 0
      ? 0
      : rows.reduce((sum, row) => sum + Math.min(1, Math.max(0, row.confidence)), 0) /
        rows.length

  return (
    <div
      data-slot="query-result-card"
      className={cn(queryResultCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-3">
        <span
          aria-hidden
          className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-foreground"
        >
          <ListNumbers size={16} weight="light" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-foreground">{heading}</h3>
          {query ? (
            <p className="mt-0.5 truncate font-dotmatrix text-xs text-muted-foreground">
              {query}
            </p>
          ) : null}
        </div>
      </div>

      {rows.length === 0 ? (
        <p
          data-slot="query-result-empty"
          className="mt-4 rounded-lg border border-dashed border-border/35 px-3 py-4 text-sm font-normal text-muted-foreground"
        >
          {emptyMessage}
        </p>
      ) : (
        <>
          <div
            aria-hidden
            className="mt-4 hidden grid-cols-[1.5fr_0.9fr_1.3fr] gap-3 font-dotmatrix text-[0.65rem] tracking-wider text-muted-foreground uppercase sm:grid"
          >
            <span>Result</span>
            <span>Value</span>
            <span>Confidence</span>
          </div>
          <div className="s02-list-in mt-1 flex flex-col divide-y divide-border/35">
            {rows.map((row) => {
              const clamped = Math.min(1, Math.max(0, row.confidence))
              const percent = Math.round(clamped * 100)
              const tone = toneFor(clamped)
              return (
                <div
                  key={row.id}
                  data-slot="query-result-row"
                  className="grid grid-cols-1 gap-1.5 py-3 transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent/40 motion-reduce:transition-none sm:grid-cols-[1.5fr_0.9fr_1.3fr] sm:items-center sm:gap-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-normal text-foreground">
                      {row.label}
                    </p>
                    {row.meta ? (
                      <p className="truncate font-dotmatrix text-[0.7rem] text-muted-foreground lowercase">
                        {row.meta}
                      </p>
                    ) : null}
                  </div>
                  <p className="font-dotmatrix text-sm text-foreground tabular-nums">
                    {formatValue(row.value)}
                  </p>
                  <div className="flex min-w-0 items-center gap-2">
                    <ProgressPrimitive.Root
                      value={percent}
                      min={0}
                      max={100}
                      aria-label={`Confidence for ${row.label}: ${percent}%`}
                      className="min-w-16 flex-1"
                    >
                      <ProgressTrack className="h-1.5">
                        <ProgressIndicator
                          className={cn(
                            tone.fill,
                            "motion-reduce:transition-none [&>span]:hidden",
                          )}
                        />
                      </ProgressTrack>
                    </ProgressPrimitive.Root>
                    <span
                      className={cn(
                        "w-10 shrink-0 text-right font-dotmatrix text-xs tabular-nums",
                        tone.text,
                      )}
                    >
                      {percent}%
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
          <p className="mt-3 border-t border-border/35 pt-3 font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
            {rows.length} rows · avg conf {Math.round(averageConfidence * 100)}%
            {footerCaption ? ` · ${footerCaption}` : ""}
          </p>
        </>
      )}
    </div>
  )
}

export { QueryResultCard }
