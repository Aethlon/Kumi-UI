import * as React from "react"
import { LayoutGridIcon as SquaresFour } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { heatmapStripVariants, type HeatmapStripVariantProps } from "./heatmap-strip.variants"
import type { HeatmapStripCell, HeatmapStripProps } from "./heatmap-strip.types"

function sampleValues(count: number) {
  return Array.from({ length: count }, (_, index) => {
    const wave = 0.45 + 0.35 * Math.sin(index / 5.5)
    const noise = Math.abs(Math.sin(index * 12.9898) * 43758.5453) % 1
    return Math.round(Math.max(0.04, Math.min(1, wave * (0.55 + noise * 0.6))) * 100) / 100
  })
}

function fillFor(ratio: number) {
  if (ratio <= 0) return "var(--muted)"
  const strength = Math.round(16 + ratio * 84)
  return `color-mix(in oklab, var(--brand) ${strength}%, var(--muted))`
}

function formatValue(value: number, max: number, unit?: string) {
  const suffix = unit ? ` ${unit}` : ""
  if (max <= 1) return `${Math.round(value * 100)}%${suffix}`
  return `${value}${suffix}`
}

function HeatmapStrip({
  className,
  variant = "default",
  size = "md",
  title = "Intensity",
  cells: cellsProp,
  values,
  maxValue,
  unit,
  showLegend = true,
  onCellHover,
  onCellSelect,
  children,
  ...props
}: HeatmapStripProps & HeatmapStripVariantProps) {
  const [hovered, setHovered] = React.useState<number | null>(null)
  const [selected, setSelected] = React.useState<number | null>(null)

  const cells = React.useMemo<HeatmapStripCell[]>(() => {
    if (cellsProp?.length) return cellsProp
    if (values?.length) return values.map((value) => ({ value }))
    return sampleValues(48).map((value) => ({ value }))
  }, [cellsProp, values])

  const max = maxValue ?? Math.max(...cells.map((cell) => cell.value), 1)
  const ceiling = max > 0 ? max : 1
  const peak = cells.length ? Math.max(...cells.map((cell) => cell.value)) : 0
  const activeIndex = hovered ?? selected ?? cells.length - 1
  const activeCell = cells[activeIndex]
  const cellHeight = size === "sm" ? "h-8" : size === "lg" ? "h-14" : "h-11"

  const describe = (cell: HeatmapStripCell, index: number) => {
    const dateLabel = cell.date
      ? new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(new Date(cell.date))
      : null
    const label = cell.label ?? dateLabel ?? `Cell ${index + 1}`
    return `${label}: ${formatValue(cell.value, ceiling, unit)}`
  }

  return (
    <div data-slot="heatmap-strip" className={cn(heatmapStripVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-baseline justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <SquaresFour size={16} weight="light" aria-hidden className="shrink-0 text-brand" />
          <span className="truncate">{title}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          PEAK {formatValue(peak, ceiling, unit)} / {cells.length} CELLS
        </p>
      </div>

      <div role="group" aria-label={`${title} intensity strip, ${cells.length} cells`} className="s02-list-in flex gap-1">
        {cells.map((cell, index) => {
          const ratio = Math.max(0, Math.min(1, cell.value / ceiling))
          return (
            <span key={index} className="min-w-0 flex-1">
              <button
                type="button"
                data-slot="heatmap-strip-cell"
                data-value={cell.value}
                title={describe(cell, index)}
                aria-label={describe(cell, index)}
                aria-pressed={selected === index || undefined}
                onMouseEnter={() => {
                  setHovered(index)
                  onCellHover?.(cell, index)
                }}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => {
                  setHovered(index)
                  onCellHover?.(cell, index)
                }}
                onBlur={() => setHovered(null)}
                onClick={() => {
                  setSelected(index)
                  onCellSelect?.(cell, index)
                }}
                style={{ background: fillFor(ratio) }}
                className={cn(
                  "min-h-11 w-full rounded-md transition-[opacity,transform] duration-150 ease-[var(--ease-snappy)] hover:-translate-y-0.5 hover:opacity-85 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transform-none",
                  cellHeight,
                  selected === index && "ring-2 ring-ring/70 ring-offset-1 ring-offset-card",
                )}
              />
            </span>
          )
        })}
      </div>

      <p aria-live="polite" className="truncate font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {activeCell ? describe(activeCell, activeIndex) : "No cells to show"}
      </p>

      {showLegend ? (
        <div aria-hidden className="flex items-center gap-1.5 self-end font-dotmatrix text-[0.625rem] text-muted-foreground uppercase">
          Less
          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
            <span key={ratio} className="size-2.5 rounded-[3px]" style={{ background: fillFor(ratio) }} />
          ))}
          More
        </div>
      ) : null}

      {children}
    </div>
  )
}

export { HeatmapStrip }
