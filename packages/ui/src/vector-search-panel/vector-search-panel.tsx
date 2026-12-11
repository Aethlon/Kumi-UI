import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { CrosshairIcon as Crosshair } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"
import {
  vectorSearchPanelVariants,
  type VectorSearchPanelVariantProps,
} from "./vector-search-panel.variants"
import type { VectorSearchPanelProps } from "./vector-search-panel.types"

const SCORE_TONE = {
  high: { fill: "bg-rx-emerald", text: "text-rx-emerald" },
  medium: { fill: "bg-rx-sky", text: "text-rx-sky" },
  low: { fill: "bg-rx-amber", text: "text-rx-amber" },
} as const

function toneFor(score: number) {
  if (score >= 0.85) return SCORE_TONE.high
  if (score >= 0.65) return SCORE_TONE.medium
  return SCORE_TONE.low
}

function VectorSearchPanel({
  className,
  variant,
  size,
  results,
  heading = "Vector results",
  query,
  selectedId,
  defaultSelectedId,
  onSelectResult,
  emptyMessage = "No matches above the current threshold.",
  ...props
}: VectorSearchPanelProps & VectorSearchPanelVariantProps) {
  const [internalSelectedId, setInternalSelectedId] = React.useState<
    string | undefined
  >(defaultSelectedId)
  const currentSelectedId = selectedId ?? internalSelectedId
  const selectedResult = results.find((result) => result.id === currentSelectedId)

  function handleSelect(resultId: string) {
    if (selectedId === undefined) setInternalSelectedId(resultId)
    const result = results.find((item) => item.id === resultId)
    if (result) onSelectResult?.(result)
  }

  return (
    <div
      data-slot="vector-search-panel"
      className={cn(vectorSearchPanelVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span
          aria-hidden
          className="grid size-8 shrink-0 place-items-center rounded-lg bg-muted text-rx-violet"
        >
          <Crosshair size={16} weight="light" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-foreground">{heading}</h3>
          {query ? (
            <p className="truncate font-dotmatrix text-xs text-muted-foreground lowercase">
              {query}
            </p>
          ) : null}
        </div>
        <Badge
          variant="secondary"
          className="shrink-0 font-dotmatrix text-[0.65rem] tabular-nums"
          aria-label={`${results.length} results`}
        >
          {results.length} hits
        </Badge>
      </div>

      {results.length === 0 ? (
        <p
          data-slot="vector-search-empty"
          className="mt-4 rounded-lg border border-dashed border-border/35 px-3 py-4 text-sm font-normal text-muted-foreground"
        >
          {emptyMessage}
        </p>
      ) : (
        <div className="mt-3 flex flex-col gap-2">
          {results.map((result, index) => {
            const clamped = Math.min(1, Math.max(0, result.score))
            const percent = Math.round(clamped * 100)
            const tone = toneFor(clamped)
            const selected = result.id === currentSelectedId
            return (
              <button
                key={result.id}
                type="button"
                data-slot="vector-result"
                data-score={percent}
                data-selected={selected}
                aria-pressed={selected}
                aria-label={`${result.title}, score ${percent}%`}
                onClick={() => handleSelect(result.id)}
                className={cn(
                  "flex min-h-11 w-full min-w-0 items-start gap-3 rounded-lg border px-3 py-2.5 text-left transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
                  selected
                    ? "border-brand/60 bg-accent/50"
                    : "border-border/35 bg-background hover:bg-accent/50",
                )}
              >
                <span
                  aria-hidden
                  className="w-6 shrink-0 pt-0.5 text-right font-dotmatrix text-xs text-muted-foreground tabular-nums"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-normal text-foreground">
                    {result.title}
                  </span>
                  {result.snippet ? (
                    <span className="mt-0.5 line-clamp-2 block text-xs font-normal break-words text-muted-foreground">
                      {result.snippet}
                    </span>
                  ) : null}
                  {result.source || result.kind ? (
                    <span className="mt-1 block font-dotmatrix text-[0.7rem] text-muted-foreground lowercase">
                      {[result.source, result.kind].filter(Boolean).join(" · ")}
                    </span>
                  ) : null}
                </span>
                <span className="w-20 shrink-0 sm:w-28">
                  <span
                    className={cn(
                      "block text-right font-dotmatrix text-sm tabular-nums",
                      tone.text,
                    )}
                  >
                    {percent}%
                  </span>
                  <ProgressPrimitive.Root
                    value={percent}
                    min={0}
                    max={100}
                    aria-label={`Score ${percent}% for ${result.title}`}
                    className="mt-1.5 w-full"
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
                </span>
              </button>
            )
          })}
        </div>
      )}

      {selectedResult ? (
        <p
          data-slot="vector-search-selection"
          aria-live="polite"
          className="mt-3 truncate border-t border-border/35 pt-3 font-dotmatrix text-[0.7rem] text-muted-foreground lowercase"
        >
          selected · {selectedResult.title}
        </p>
      ) : null}
    </div>
  )
}

export { VectorSearchPanel }
