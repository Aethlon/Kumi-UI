import * as React from "react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { chartLegendVariants, type ChartLegendVariantProps } from "./chart-legend.variants"
import type { ChartLegendItem, ChartLegendProps } from "./chart-legend.types"

const DEFAULT_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--rx-cyan)",
] as const

function ChartLegend({
  items,
  hiddenIds,
  defaultHiddenIds,
  showToggleAll = true,
  onToggle,
  onVisibilityChange,
  emptyLabel = "No series",
  className,
  variant,
  orientation,
  size,
  children,
  ...props
}: ChartLegendProps & ChartLegendVariantProps) {
  const [internalHidden, setInternalHidden] = React.useState<string[]>(() => [
    ...new Set([
      ...(defaultHiddenIds ?? []),
      ...(items ?? []).filter((item) => item.visible === false).map((item) => item.id),
    ]),
  ])
  const resolvedHidden = hiddenIds ?? internalHidden
  const resolvedItems = items ?? []
  const isVisible = (item: ChartLegendItem) => !resolvedHidden.includes(item.id)

  const applyHidden = (nextHidden: string[]) => {
    if (hiddenIds === undefined) setInternalHidden(nextHidden)
    onVisibilityChange?.(nextHidden)
  }

  const toggleItem = (item: ChartLegendItem) => {
    const nextVisible = !isVisible(item)
    const nextHidden = nextVisible
      ? resolvedHidden.filter((id) => id !== item.id)
      : [...resolvedHidden, item.id]
    applyHidden(nextHidden)
    onToggle?.(item.id, item, nextVisible)
  }

  const toggleAll = () => {
    const anyVisible = resolvedItems.some((item) => isVisible(item) && !item.disabled)
    const nextHidden = anyVisible
      ? resolvedItems.filter((item) => !item.disabled).map((item) => item.id)
      : []
    applyHidden(nextHidden)
  }

  if (resolvedItems.length === 0) {
    return (
      <div data-slot="chart-legend" className={cn(chartLegendVariants({ variant, orientation, size }), className)} {...props}>
        {children ?? <span className="text-sm font-normal text-muted-foreground">{emptyLabel}</span>}
      </div>
    )
  }

  const anyVisible = resolvedItems.some((item) => isVisible(item))
  return (
    <div data-slot="chart-legend" className={cn(chartLegendVariants({ variant, orientation, size }), className)} {...props}>
      {resolvedItems.map((item, index) => {
        const visible = isVisible(item)
        const color = item.color ?? DEFAULT_COLORS[index % DEFAULT_COLORS.length]
        const swatch = (
          <span
            aria-hidden="true"
            className="size-2.5 shrink-0 rounded-[4px] transition-[background-color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            style={{ backgroundColor: visible ? color : "var(--muted)" }}
          />
        )
        const label = (
          <>
            {swatch}
            <span className={cn("truncate", !visible && "text-muted-foreground line-through decoration-muted-foreground/60")}>
              {item.label}
            </span>
            {item.value ? (
              <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">{item.value}</span>
            ) : null}
          </>
        )
        const itemClass =
          "inline-flex min-h-11 max-w-full items-center gap-2 rounded-lg px-2.5 py-1 text-sm font-normal transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
        if (item.disabled) {
          return (
            <span
              key={item.id}
              data-slot="chart-legend-item"
              data-visible={visible || undefined}
              aria-disabled="true"
              className={cn(itemClass, "opacity-50")}
            >
              {label}
            </span>
          )
        }
        return (
          <button
            key={item.id}
            type="button"
            data-slot="chart-legend-item"
            data-visible={visible || undefined}
            aria-pressed={visible}
            aria-label={`${visible ? "Hide" : "Show"} ${item.label} series`}
            onClick={() => toggleItem(item)}
            className={cn(
              itemClass,
              "cursor-pointer hover:bg-accent/70 active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
              !visible && "text-muted-foreground",
            )}
          >
            {label}
          </button>
        )
      })}
      {showToggleAll && resolvedItems.length > 1 ? (
        <Button
          type="button"
          variant="ghost"
          size="xs"
          onClick={toggleAll}
          className="ml-1 min-h-11 active:scale-[0.98]"
        >
          {anyVisible ? "Hide all" : "Show all"}
        </Button>
      ) : null}
      {children}
    </div>
  )
}

export { ChartLegend }
