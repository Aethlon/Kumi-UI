import { ChevronRightIcon as CaretRight } from "@kumi/icons"

import { cn } from "@kumi/utils"

import {
  insightListRowVariants,
  insightListVariants,
  type InsightListVariantProps,
} from "./insight-list.variants"
import type { InsightListProps } from "./insight-list.types"

function confidenceDot(confidence: number | undefined) {
  if (confidence === undefined) return "bg-muted-foreground/50"
  if (confidence >= 75) return "bg-rx-emerald"
  if (confidence >= 45) return "bg-rx-amber"
  return "bg-rx-rose"
}

function InsightList({
  items,
  selectedId,
  onSelect,
  emptyLabel = "No insights to show.",
  ariaLabel = "Insights",
  variant,
  className,
  ...props
}: InsightListProps & InsightListVariantProps) {
  return (
    <ul
      data-slot="insight-list"
      aria-label={ariaLabel}
      className={cn(insightListVariants({ variant }), "motion-safe:s02-list-in", className)}
      {...props}
    >
      {items.length === 0 ? (
        <li>
          <p className="px-3 py-6 text-center text-sm font-normal text-muted-foreground">
            {emptyLabel}
          </p>
        </li>
      ) : (
        items.map((item) => {
          const selected = selectedId !== undefined && item.id === selectedId
          const clamped =
            item.confidence === undefined
              ? undefined
              : Math.min(100, Math.max(0, Math.round(item.confidence)))
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-current={selected || undefined}
                aria-pressed={onSelect ? selected : undefined}
                onClick={() => onSelect?.(item)}
                className={cn(insightListRowVariants({ selected }))}
              >
                <span
                  aria-hidden
                  className={cn("size-1.5 shrink-0 rounded-full", confidenceDot(clamped))}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-normal text-foreground">
                    {item.title}
                  </span>
                  {item.description ? (
                    <span className="block truncate text-xs font-normal text-muted-foreground">
                      {item.description}
                    </span>
                  ) : null}
                </span>
                {(clamped !== undefined || item.time) && (
                  <span className="flex shrink-0 flex-col items-end gap-0.5">
                    {clamped !== undefined ? (
                      <span className="font-dotmatrix text-[0.65rem] text-foreground tabular-nums">
                        <span className="sr-only">confidence </span>
                        {clamped}%
                      </span>
                    ) : null}
                    {item.time ? (
                      <span className="font-dotmatrix text-[0.62rem] text-muted-foreground tabular-nums">
                        {item.time}
                      </span>
                    ) : null}
                  </span>
                )}
                <CaretRight
                  size={14}
                  weight="light"
                  aria-hidden
                  className="shrink-0 text-muted-foreground"
                />
              </button>
            </li>
          )
        })
      )}
    </ul>
  )
}

export { InsightList }
