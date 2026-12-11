import { useEffect, useState } from "react"

import { cn } from "@kumi/utils"

import { columnChartVariants, type ColumnChartVariantProps } from "./column-chart.variants"
import type { ColumnChartDatum, ColumnChartProps } from "./column-chart.types"

const PALETTE = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--brand)",
  "var(--rx-cyan)",
  "var(--rx-orange)",
] as const

function colorAt(datum: ColumnChartDatum, index: number) {
  return datum.color ?? PALETTE[index % PALETTE.length]
}

function truncate(label: string, max: number) {
  return label.length > max ? `${label.slice(0, Math.max(0, max - 1))}…` : label
}

function niceCeil(value: number) {
  if (!Number.isFinite(value) || value <= 0) return 1
  const power = 10 ** Math.floor(Math.log10(value))
  const scaled = value / power
  const step = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 2.5 ? 2.5 : scaled <= 5 ? 5 : 10
  return step * power
}

const W = 320
const PAD_L = 78
const PAD_R = 48
const ROW_H = 30
const BAR_H = 14

function ColumnChart({
  data,
  title,
  ariaLabel,
  showLegend = true,
  formatValue = (value: number) => value.toLocaleString(undefined, { maximumFractionDigits: 1 }),
  variant,
  size,
  className,
  children,
  ...props
}: ColumnChartProps & ColumnChartVariantProps) {
  const [highlighted, setHighlighted] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const total = data.reduce((sum, datum) => sum + Math.max(0, datum.value), 0)
  const maxNice = niceCeil(Math.max(0, ...data.map((datum) => datum.value)))
  const plotW = W - PAD_L - PAD_R
  const H = 12 + Math.max(1, data.length) * ROW_H + 6
  const ticks = [0, 0.5, 1].map((fraction) => fraction * maxNice)
  const active = highlighted !== null ? data[highlighted] : undefined
  const readout = active
    ? `${active.label} · ${formatValue(active.value)}`
    : `${data.length} POINTS · TOTAL ${formatValue(total)}`
  const label = ariaLabel ?? (title ? `${title} column chart. ${readout}` : `Column chart. ${readout}`)

  const setActive = (index: number | null) => setHighlighted(index)

  return (
    <div
      data-slot="column-chart"
      data-highlighted-index={highlighted ?? undefined}
      className={cn(columnChartVariants({ variant, size }), className)}
      {...props}
    >
      {title ? (
        <div className="flex min-w-0 items-baseline justify-between gap-3">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          <p
            key={readout}
            className="s02-overlay-in shrink-0 font-dotmatrix text-xs text-muted-foreground motion-reduce:animate-none"
          >
            {readout}
          </p>
        </div>
      ) : null}
      {children}
      {data.length === 0 ? (
        <p className="py-6 text-sm font-normal text-muted-foreground">No data to chart yet.</p>
      ) : (
        <>
          <svg
            role="img"
            aria-label={label}
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full"
            data-slot="column-chart-svg"
          >
            {ticks.map((tick) => {
              const x = PAD_L + (tick / maxNice) * plotW
              return (
                <line
                  key={tick}
                  x1={x}
                  x2={x}
                  y1={4}
                  y2={H - 6}
                  stroke="var(--border)"
                  strokeWidth={tick === 0 ? 1 : 0.6}
                  opacity={tick === 0 ? 1 : 0.55}
                />
              )
            })}
            {data.map((datum, index) => {
              const value = Math.max(0, datum.value)
              const fullW = (value / maxNice) * plotW
              const w = mounted ? fullW : 0
              const y = 6 + index * ROW_H
              const isActive = highlighted === index
              const dimmed = highlighted !== null && !isActive
              return (
                <g
                  key={`${datum.label}-${index}`}
                  data-point={index}
                  data-highlighted={isActive || undefined}
                  tabIndex={0}
                  role="button"
                  aria-label={`${datum.label}: ${formatValue(datum.value)}`}
                  onMouseOver={() => setActive(index)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(index)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(index)}
                  className="cursor-pointer transition-opacity duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
                  opacity={dimmed ? 0.45 : 1}
                >
                  <rect x={0} y={y} width={W} height={ROW_H - 4} fill="transparent" />
                  <rect
                    x={PAD_L}
                    y={y + (ROW_H - 4 - BAR_H) / 2}
                    width={w}
                    height={BAR_H}
                    rx={Math.min(4, BAR_H / 2)}
                    fill={colorAt(datum, index)}
                    className="motion-safe:transition-[width] motion-safe:duration-300 motion-safe:ease-[var(--ease-smooth)] motion-reduce:transition-none"
                    style={{ transitionDelay: `${Math.min(index * 30, 240)}ms` }}
                  />
                  <text
                    x={PAD_L - 8}
                    y={y + (ROW_H - 4) / 2 + 3}
                    textAnchor="end"
                    fontSize={8.5}
                    className={cn(
                      "font-dotmatrix",
                      isActive ? "fill-foreground" : "fill-muted-foreground",
                    )}
                  >
                    {truncate(datum.label, 11)}
                  </text>
                  <text
                    x={PAD_L + w + 6}
                    y={y + (ROW_H - 4) / 2 + 3}
                    fontSize={8.5}
                    className="fill-muted-foreground font-dotmatrix"
                  >
                    {formatValue(datum.value)}
                  </text>
                </g>
              )
            })}
          </svg>
          <ul className="sr-only">
            {data.map((datum, index) => (
              <li key={`${datum.label}-${index}`}>
                {datum.label}: {formatValue(datum.value)}
              </li>
            ))}
          </ul>
          {showLegend ? (
            <div className="flex flex-wrap items-center gap-1.5" aria-label="Column chart legend">
              {data.map((datum, index) => (
                <button
                  key={`${datum.label}-${index}`}
                  type="button"
                  data-highlighted={highlighted === index || undefined}
                  aria-pressed={highlighted === index}
                  onMouseEnter={() => setActive(index)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(index)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(index)}
                  className="inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-md px-2 py-1 text-xs font-normal text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
                >
                  <span
                    aria-hidden
                    className="size-2.5 shrink-0 rounded-sm"
                    style={{ backgroundColor: colorAt(datum, index) }}
                  />
                  <span className="truncate">{truncate(datum.label, 18)}</span>
                  <span className="font-dotmatrix">{formatValue(datum.value)}</span>
                </button>
              ))}
            </div>
          ) : null}
        </>
      )}
    </div>
  )
}

export { ColumnChart }
