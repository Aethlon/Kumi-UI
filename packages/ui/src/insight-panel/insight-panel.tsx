import * as React from "react"
import { LightbulbIcon as Lightbulb } from "@kumi/icons"

import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

import {
  insightPanelChipVariants,
  insightPanelVariants,
  type InsightPanelVariantProps,
} from "./insight-panel.variants"
import type { InsightPanelProps } from "./insight-panel.types"

function InsightPanel({
  title = "Insights",
  subtitle,
  items,
  filter,
  defaultFilter = "all",
  onFilterChange,
  selectedId,
  onSelect,
  emptyLabel = "No insights in this category.",
  variant,
  className,
  ...props
}: InsightPanelProps & InsightPanelVariantProps) {
  const [internalFilter, setInternalFilter] = React.useState(defaultFilter)
  const activeFilter = filter ?? internalFilter

  const categories = React.useMemo(() => {
    const seen: string[] = []
    for (const item of items) {
      if (item.category && !seen.includes(item.category)) seen.push(item.category)
    }
    return ["all", ...seen]
  }, [items])

  const visible = React.useMemo(
    () =>
      activeFilter === "all"
        ? items
        : items.filter((item) => item.category === activeFilter),
    [items, activeFilter],
  )

  const chooseFilter = (next: string) => {
    if (filter === undefined) setInternalFilter(next)
    onFilterChange?.(next)
  }

  const countFor = (category: string) =>
    category === "all" ? items.length : items.filter((i) => i.category === category).length

  return (
    <section
      data-slot="insight-panel"
      data-active-filter={activeFilter}
      aria-label={title}
      className={cn(insightPanelVariants({ variant }), className)}
      {...props}
    >
      <div className="flex min-w-0 flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-foreground">{title}</h2>
          {subtitle ? (
            <p className="mt-0.5 text-sm font-normal text-muted-foreground">{subtitle}</p>
          ) : null}
        </div>
        <Badge
          variant="secondary"
          className="shrink-0 font-dotmatrix text-[0.62rem] tracking-wide uppercase"
        >
          {visible.length} of {items.length}
        </Badge>
      </div>

      {categories.length > 1 ? (
        <div
          role="group"
          aria-label="Filter insights by category"
          className="flex flex-wrap gap-1.5"
        >
          {categories.map((category) => {
            const selected = activeFilter === category
            return (
              <button
                key={category}
                type="button"
                aria-pressed={selected}
                onClick={() => chooseFilter(category)}
                className={cn(insightPanelChipVariants({ selected }))}
              >
                <span className="capitalize">{category === "all" ? "All" : category}</span>
                <span className="font-dotmatrix text-[0.62rem] tabular-nums opacity-70">
                  {countFor(category)}
                </span>
              </button>
            )
          })}
        </div>
      ) : null}

      {visible.length > 0 ? (
        <ul
          key={activeFilter}
          className="grid max-h-80 gap-2 overflow-y-auto overscroll-contain pr-0.5 motion-safe:s02-list-in"
        >
          {visible.map((item) => {
            const selected = selectedId !== undefined && item.id === selectedId
            const clamped =
              item.confidence === undefined
                ? undefined
                : Math.min(100, Math.max(0, Math.round(item.confidence)))
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-pressed={onSelect ? selected : undefined}
                  onClick={() => onSelect?.(item)}
                  className={cn(
                    "flex min-h-11 w-full min-w-0 items-start gap-2.5 rounded-lg border border-border/35 px-3 py-2.5 text-left transition-[background-color,color,border-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
                    selected
                      ? "border-brand/40 bg-accent"
                      : "bg-muted/35 hover:bg-accent/70",
                    onSelect ? "cursor-pointer" : "cursor-default",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "mt-0.5 inline-flex shrink-0",
                      selected ? "text-brand" : "text-muted-foreground",
                    )}
                  >
                    <Lightbulb size={14} weight="light" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-normal text-foreground">
                      {item.title}
                    </span>
                    {item.description ? (
                      <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed font-normal text-muted-foreground">
                        {item.description}
                      </span>
                    ) : null}
                    {(clamped !== undefined || item.time || item.source) && (
                      <span className="mt-1 block font-dotmatrix text-[0.62rem] text-muted-foreground tabular-nums">
                        {[
                          clamped !== undefined ? `CONF ${clamped}%` : null,
                          item.source,
                          item.time,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="py-6 text-center text-sm font-normal text-muted-foreground">{emptyLabel}</p>
      )}
    </section>
  )
}

export { InsightPanel }
