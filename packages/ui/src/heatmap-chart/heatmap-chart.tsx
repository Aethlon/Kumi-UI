import { useState } from "react"

import { cn } from "@kumi/utils"

import { heatmapChartVariants, type HeatmapChartVariantProps } from "./heatmap-chart.variants"
import type { HeatmapChartProps, HeatmapChartRow } from "./heatmap-chart.types"

const PALETTE = [
  "var(--chart-2)",
  "var(--chart-1)",
  "var(--chart-4)",
  "var(--chart-3)",
  "var(--chart-5)",
  "var(--brand)",
  "var(--rx-cyan)",
  "var(--rx-orange)",
] as const

function colorAt(row: HeatmapChartRow, index: number) {
  return row.color ?? PALETTE[index % PALETTE.length]
}

function truncate(label: string, max: number) {
  return label.length > max ? `${label.slice(0, Math.max(0, max - 1))}…` : label
}

const W = 320
const PAD_L = 66
const PAD_R = 8
const PAD_T = 22
const PAD_B = 8
const CELL_H = 22
const GAP = 3

function HeatmapChart({
  rows,
  columns,
  title,
  ariaLabel,
  showLegend = true,
  formatValue = (value: number) => value.toLocaleString(undefined, { maximumFractionDigits: 1 }),
  variant,
  size,
  className,
  children,
  ...props
}: HeatmapChartProps & HeatmapChartVariantProps) {
  const [highlighted, setHighlighted] = useState<number | null>(null)

  const colCount = Math.max(
    columns?.length ?? 0,
    ...rows.map((row) => row.values.length),
    1,
  )
  const cols = Array.from({ length: colCount }, (_, index) => columns?.[index] ?? `C${index + 1}`)
  const maxValue = Math.max(0, ...rows.flatMap((row) => row.values.map((value) => Math.max(0, value))))
  const scaleMax = maxValue > 0 ? maxValue : 1
  const cellW = (W - PAD_L - PAD_R) / colCount
  const H = PAD_T + rows.length * (CELL_H + GAP) + PAD_B

  const activeRow = highlighted !== null ? rows[Math.floor(highlighted / colCount)] : undefined
  const activeCol = highlighted !== null ? cols[highlighted % colCount] : undefined
  const activeValue =
    highlighted !== null
      ? activeRow?.values[highlighted % colCount]
      : undefined
  const readout =
    activeRow && activeCol !== undefined && activeValue !== undefined
      ? `${activeRow.label} · ${activeCol} · ${formatValue(activeValue)}`
      : `MAX ${formatValue(maxValue)}`
  const label = ariaLabel ?? (title ? `${title} heatmap chart. ${readout}` : `Heatmap chart. ${readout}`)

  const setActive = (index: number | null) => setHighlighted(index)

  return (
    <div
      data-slot="heatmap-chart"
      data-highlighted-index={highlighted ?? undefined}
      className={cn(heatmapChartVariants({ variant, size }), className)}
      {...props}
    >
      {title ? (
        <div className="flex min-w-0 items-baseline justify-between gap-3">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
            <span key={readout} className="s02-pop-in inline-block motion-reduce:animate-none">
              {readout}
            </span>
          </p>
        </div>
      ) : null}
      {children}
      {rows.length === 0 ? (
        <p className="py-6 text-sm font-normal text-muted-foreground">No data to chart yet.</p>
      ) : (
        <>
          <svg
            role="img"
            aria-label={label}
            viewBox={`0 0 ${W} ${H}`}
            className="s02-list-in h-auto w-full"
            data-slot="heatmap-chart-svg"
          >
            {cols.map((column, index) => (
              <text
                key={`${column}-${index}`}
                x={PAD_L + index * cellW + cellW / 2}
                y={14}
                textAnchor="middle"
                fontSize={8.5}
                className="fill-muted-foreground font-dotmatrix"
              >
                {truncate(column, 8)}
              </text>
            ))}
            {rows.map((row, rowIndex) => {
              const y = PAD_T + rowIndex * (CELL_H + GAP)
              return (
                <g key={`${row.label}-${rowIndex}`}>
                  <text
                    x={PAD_L - 8}
                    y={y + CELL_H / 2 + 3}
                    textAnchor="end"
                    fontSize={8.5}
                    className="fill-muted-foreground font-dotmatrix"
                  >
                    {truncate(row.label, 11)}
                  </text>
                  {row.values.map((value, colIndex) => {
                    const cellIndex = rowIndex * colCount + colIndex
                    const t = Math.min(1, Math.max(0, value) / scaleMax)
                    const isActive = highlighted === cellIndex
                    const dimmed = highlighted !== null && !isActive
                    const x = PAD_L + colIndex * cellW
                    return (
                      <g
                        key={cellIndex}
                        data-point={cellIndex}
                        data-highlighted={isActive || undefined}
                        tabIndex={0}
                        role="button"
                        aria-label={`${row.label}, ${cols[colIndex]}: ${formatValue(value)}`}
                        onMouseOver={() => setActive(cellIndex)}
                        onMouseLeave={() => setActive(null)}
                        onFocus={() => setActive(cellIndex)}
                        onBlur={() => setActive(null)}
                        onClick={() => setActive(cellIndex)}
                        className="cursor-pointer transition-opacity duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
                        opacity={dimmed ? 0.5 : 1}
                      >
                        <rect
                          x={x + 0.5}
                          y={y + 0.5}
                          width={cellW - 1}
                          height={CELL_H - 1}
                          rx={3}
                          fill={colorAt(row, rowIndex)}
                          fillOpacity={0.12 + 0.88 * t}
                          className="transition-[fill-opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                          stroke={isActive ? "var(--foreground)" : "none"}
                          strokeWidth={isActive ? 1.5 : 0}
                        />
                        {cellW > 26 ? (
                          <text
                            x={x + cellW / 2}
                            y={y + CELL_H / 2 + 3}
                            textAnchor="middle"
                            fontSize={8.5}
                            fill={t >= 0.55 ? "var(--background)" : "var(--muted-foreground)"}
                            className="font-dotmatrix"
                          >
                            {formatValue(value)}
                          </text>
                        ) : null}
                      </g>
                    )
                  })}
                </g>
              )
            })}
          </svg>
          <ul className="sr-only">
            {rows.flatMap((row, rowIndex) =>
              row.values.map((value, colIndex) => (
                <li key={`${rowIndex}-${colIndex}`}>
                  {row.label}, {cols[colIndex]}: {formatValue(value)}
                </li>
              )),
            )}
          </ul>
          {showLegend ? (
            <div className="flex flex-wrap items-center gap-2" aria-label="Heatmap scale legend">
              <span className="font-dotmatrix text-xs text-muted-foreground">LOW</span>
              <span className="flex items-center gap-1" aria-hidden>
                {[0.15, 0.38, 0.61, 0.84, 1].map((opacity) => (
                  <span
                    key={opacity}
                    className="size-3 rounded-sm border border-border/35"
                    style={{ backgroundColor: "var(--chart-2)", opacity }}
                  />
                ))}
              </span>
              <span className="font-dotmatrix text-xs text-muted-foreground">
                HIGH {formatValue(maxValue)}
              </span>
            </div>
          ) : null}
        </>
      )}
    </div>
  )
}

export { HeatmapChart }
