import * as React from "react"
import { CheckIcon as Check, LightbulbIcon as Lightbulb } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Checkbox } from "../checkbox/checkbox"
import { Progress, ProgressIndicator, ProgressTrack } from "../progress/progress"
import {
  recommendationListVariants,
  type RecommendationListVariantProps,
} from "./recommendation-list.variants"
import type {
  RecommendationImpact,
  RecommendationItem,
  RecommendationListProps,
} from "./recommendation-list.types"

const IMPACT_BADGE: Record<
  RecommendationImpact,
  "default" | "secondary" | "outline"
> = {
  high: "default",
  medium: "secondary",
  low: "outline",
}

/* Impact tint lives on the badge (the indicator) only; the printed
   "high impact" / "medium impact" / "low impact" word always carries
   the meaning alongside the colour. */
const IMPACT_TINT: Record<RecommendationImpact, string> = {
  high: "border-rx-emerald/30 bg-rx-emerald/15 text-rx-emerald",
  medium: "border-rx-sky/30 bg-rx-sky/15 text-rx-sky",
  low: "border-border/35 bg-muted/50 text-muted-foreground",
}

function clampConfidence(value: number) {
  return Math.min(100, Math.max(0, Math.round(value)))
}

function RecommendationList({
  items,
  title = "Recommendations",
  subtitle,
  emptyLabel = "No recommendations yet.",
  applyLabel = "Apply",
  selectedIds,
  defaultSelectedIds,
  onSelectionChange,
  onApply,
  variant,
  density,
  className,
  ...props
}: RecommendationListProps & RecommendationListVariantProps) {
  const [internalSelected, setInternalSelected] = React.useState<string[]>(
    defaultSelectedIds ?? [],
  )
  const [appliedIds, setAppliedIds] = React.useState<string[]>([])

  const currentSelected = selectedIds ?? internalSelected

  function toggleSelected(item: RecommendationItem, checked: boolean) {
    const next = checked
      ? Array.from(new Set([...currentSelected, item.id]))
      : currentSelected.filter((id) => id !== item.id)
    if (selectedIds === undefined) setInternalSelected(next)
    onSelectionChange?.(next)
  }

  function apply(item: RecommendationItem) {
    setAppliedIds((prev) =>
      prev.includes(item.id) ? prev : [...prev, item.id],
    )
    onApply?.(item)
  }

  return (
    <div
      data-slot="recommendation-list"
      className={cn(
        recommendationListVariants({ variant, density }),
        "flex flex-col gap-3",
        className,
      )}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-base font-semibold text-foreground">
            <Lightbulb
              size={16}
              weight="light"
              aria-hidden
              className="shrink-0 text-muted-foreground"
            />
            <span className="min-w-0">{title}</span>
          </p>
          {subtitle ? (
            <p className="mt-1 text-sm font-normal text-muted-foreground">
              {subtitle}
            </p>
          ) : null}
        </div>
        <p
          aria-live="polite"
          className="shrink-0 font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
        >
          {items.length} ranked · {currentSelected.length} selected
        </p>
      </div>

      {items.length === 0 ? (
        <p className="rounded-lg bg-muted/35 px-3 py-4 text-sm font-normal text-muted-foreground">
          {emptyLabel}
        </p>
      ) : (
        <ol className="s02-list-in grid gap-2">
          {items.map((item, index) => {
            const impact = item.impact ?? "medium"
            const isSelected = currentSelected.includes(item.id)
            const isApplied = appliedIds.includes(item.id)
            const confidence =
              item.confidence === undefined
                ? undefined
                : clampConfidence(item.confidence)
            return (
              <li
                key={item.id}
                data-slot="recommendation-list-item"
                data-impact={impact}
                data-selected={isSelected || undefined}
                data-applied={isApplied || undefined}
                className={cn(
                  "flex min-w-0 items-start gap-3 rounded-lg border border-border/35 bg-muted/35 px-3 py-3 transition-[background-color,border-color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  isApplied && "opacity-70",
                )}
              >
                <span
                  aria-hidden
                  className="flex size-7 shrink-0 items-center justify-center rounded-md border border-border/35 bg-card font-dotmatrix text-xs text-muted-foreground"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <p className="min-w-0 text-sm font-normal break-words text-foreground">
                      {item.title}
                    </p>
                    <Badge
                      variant={IMPACT_BADGE[impact]}
                      className={cn(
                        "shrink-0 font-dotmatrix text-[0.6rem] tracking-widest uppercase",
                        IMPACT_TINT[impact],
                      )}
                    >
                      {impact} impact
                    </Badge>
                  </div>
                  {item.rationale ? (
                    <p className="mt-1 text-sm font-normal break-words text-muted-foreground">
                      {item.rationale}
                    </p>
                  ) : null}
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    {item.category ? (
                      <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
                        {item.category}
                      </span>
                    ) : null}
                    {item.effort ? (
                      <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
                        Effort · {item.effort}
                      </span>
                    ) : null}
                    {confidence !== undefined ? (
                      <span className="flex min-w-28 flex-1 items-center gap-2 sm:max-w-44">
                        <Progress
                          value={confidence}
                          aria-label={`${item.title} confidence`}
                          className="min-w-0 flex-1 gap-0"
                        >
                          <ProgressTrack className="h-1.5">
                            <ProgressIndicator className="bg-brand motion-reduce:transition-none" />
                          </ProgressTrack>
                        </Progress>
                        <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground">
                          {confidence}%
                        </span>
                      </span>
                    ) : null}
                  </div>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-2">
                  <Checkbox
                    checked={isSelected}
                    aria-label={`Select recommendation: ${item.title}`}
                    onCheckedChange={(checked) =>
                      toggleSelected(item, checked === true)
                    }
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant={isApplied ? "ghost" : "secondary"}
                    disabled={isApplied}
                    onClick={() => apply(item)}
                    className="min-h-11 gap-1 sm:min-h-7"
                  >
                    {isApplied ? (
                      <>
                        <Check size={12} weight="light" aria-hidden />
                        Applied
                      </>
                    ) : (
                      applyLabel
                    )}
                  </Button>
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}

export { RecommendationList }
