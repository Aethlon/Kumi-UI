import * as React from "react"
import { MinusIcon as Minus, TrendDownIcon as TrendDown, TrendUpIcon as TrendUp } from "@kumi/icons"

import { Badge } from "../badge/badge"
import { Sparkline } from "../sparkline/sparkline"
import { cn } from "@kumi/utils"

import {
  trendPanelChipVariants,
  trendPanelVariants,
  type TrendPanelVariantProps,
} from "./trend-panel.variants"
import type {
  TrendPanelDirection,
  TrendPanelItem,
  TrendPanelProps,
  TrendPanelSort,
} from "./trend-panel.types"

const SORTS: { value: TrendPanelSort; label: string }[] = [
  { value: "delta-desc", label: "Largest rise" },
  { value: "delta-asc", label: "Largest fall" },
  { value: "label", label: "A–Z" },
]

function directionIcon(direction: TrendPanelDirection) {
  if (direction === "up") return TrendUp
  if (direction === "down") return TrendDown
  return Minus
}

function deltaClass(item: TrendPanelItem) {
  if (item.deltaPercent === 0) return "text-muted-foreground"
  const good = item.invert ? item.deltaPercent < 0 : item.deltaPercent > 0
  return good ? "text-rx-emerald" : "text-rx-rose"
}

function formatDelta(delta: number) {
  const sign = delta > 0 ? "+" : delta < 0 ? "-" : ""
  return `${sign}${Math.abs(delta)}%`
}

function sortItems(items: TrendPanelItem[], sort: TrendPanelSort) {
  const copy = [...items]
  if (sort === "delta-desc") copy.sort((a, b) => b.deltaPercent - a.deltaPercent)
  if (sort === "delta-asc") copy.sort((a, b) => a.deltaPercent - b.deltaPercent)
  if (sort === "label") copy.sort((a, b) => a.label.localeCompare(b.label))
  return copy
}

function TrendPanel({
  title = "Trends",
  subtitle,
  trends,
  sort,
  defaultSort = "delta-desc",
  onSortChange,
  selectedId,
  onSelect,
  emptyLabel = "No trends to show.",
  variant,
  className,
  ...props
}: TrendPanelProps & TrendPanelVariantProps) {
  const [internalSort, setInternalSort] = React.useState<TrendPanelSort>(defaultSort)
  const activeSort = sort ?? internalSort
  const sorted = React.useMemo(() => sortItems(trends, activeSort), [trends, activeSort])

  const chooseSort = (next: TrendPanelSort) => {
    if (sort === undefined) setInternalSort(next)
    onSortChange?.(next)
  }

  const deltaAriaSort =
    activeSort === "delta-desc"
      ? "descending"
      : activeSort === "delta-asc"
        ? "ascending"
        : "none"

  return (
    <section
      data-slot="trend-panel"
      aria-label={title}
      className={cn(trendPanelVariants({ variant }), className)}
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
          {trends.length} metrics
        </Badge>
      </div>

      <div role="group" aria-label="Sort trends" className="flex flex-wrap gap-1.5">
        {SORTS.map((entry) => {
          const selected = activeSort === entry.value
          return (
            <button
              key={entry.value}
              type="button"
              aria-pressed={selected}
              onClick={() => chooseSort(entry.value)}
              className={cn(trendPanelChipVariants({ selected }))}
            >
              {entry.label}
            </button>
          )
        })}
      </div>

      <div className="overflow-x-auto rounded-lg border border-border/35">
        <table className="w-full min-w-[26rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-border/35">
              <th
                scope="col"
                className="px-3 py-2 font-dotmatrix text-[0.62rem] font-normal tracking-wide text-muted-foreground uppercase"
              >
                Metric
              </th>
              <th
                scope="col"
                className="px-3 py-2 font-dotmatrix text-[0.62rem] font-normal tracking-wide text-muted-foreground uppercase"
              >
                Value
              </th>
              <th
                scope="col"
                aria-sort={deltaAriaSort}
                className="px-3 py-2 font-dotmatrix text-[0.62rem] font-normal tracking-wide text-muted-foreground uppercase"
              >
                Delta
              </th>
              <th
                scope="col"
                className="px-3 py-2 font-dotmatrix text-[0.62rem] font-normal tracking-wide text-muted-foreground uppercase"
              >
                Trend
              </th>
            </tr>
          </thead>
          <tbody key={activeSort} className="s02-list-in">
            {sorted.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-3 py-6 text-center text-sm font-normal text-muted-foreground"
                >
                  {emptyLabel}
                </td>
              </tr>
            ) : (
              sorted.map((item) => {
                const Icon = directionIcon(item.direction)
                const selected = selectedId !== undefined && item.id === selectedId
                return (
                  <tr
                    key={item.id}
                    data-direction={item.direction}
                    className={cn(
                      "border-b border-border/25 transition-colors duration-150 ease-[var(--ease-snappy)] last:border-b-0 motion-reduce:transition-none",
                      selected ? "bg-accent" : "hover:bg-accent/50",
                    )}
                  >
                    <td className="px-3 py-2.5">
                      <button
                        type="button"
                        aria-current={selected || undefined}
                        aria-pressed={onSelect ? selected : undefined}
                        onClick={() => onSelect?.(item)}
                        className="flex min-h-11 min-w-0 items-center gap-2 rounded-md text-left transition-transform duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 sm:min-h-0"
                      >
                        <span
                          aria-hidden
                          className={cn("inline-flex shrink-0", deltaClass(item))}
                        >
                          <Icon size={14} weight="light" />
                        </span>
                        <span className="truncate text-sm font-normal text-foreground">
                          {item.label}
                        </span>
                      </button>
                    </td>
                    <td className="px-3 py-2.5">
                      <span className="font-dotmatrix text-sm font-normal text-foreground tabular-nums">
                        {item.value}
                      </span>
                      {item.unit ? (
                        <span className="ml-1 text-xs font-normal text-muted-foreground">
                          {item.unit}
                        </span>
                      ) : null}
                    </td>
                    <td className="px-3 py-2.5">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 font-dotmatrix text-xs tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                          deltaClass(item),
                        )}
                      >
                        <Icon size={12} weight="light" aria-hidden />
                        {formatDelta(item.deltaPercent)}
                      </span>
                    </td>
                    <td className="w-28 px-3 py-2.5">
                      {item.data && item.data.length > 1 ? (
                        <Sparkline
                          data={item.data}
                          label={`${item.label} trend`}
                          className="h-7 w-full"
                        />
                      ) : (
                        <span className="text-sm text-muted-foreground">—</span>
                      )}
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export { TrendPanel }
