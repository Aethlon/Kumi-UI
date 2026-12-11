import { useState } from "react"

import { cn } from "@kumi/utils"

import { bubbleChartVariants, type BubbleChartVariantProps } from "./bubble-chart.variants"
import type { BubbleChartDatum, BubbleChartProps } from "./bubble-chart.types"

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

function colorAt(datum: BubbleChartDatum, index: number) {
  return datum.color ?? PALETTE[index % PALETTE.length]
}

function truncate(label: string, max: number) {
  return label.length > max ? `${label.slice(0, Math.max(0, max - 1))}…` : label
}

function domain(values: number[]) {
  if (values.length === 0) return { min: 0, max: 1 }
  let min = Math.min(...values)
  let max = Math.max(...values)
  if (min === max) {
    min -= 1
    max += 1
  }
  const pad = (max - min) * 0.08
  return { min: min - pad, max: max + pad }
}

const W = 320
const H = 190
const PAD_L = 38
const PAD_R = 12
const PAD_T = 12
const PAD_B = 30

function BubbleChart({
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
}: BubbleChartProps & BubbleChartVariantProps) {
  const [highlighted, setHighlighted] = useState<number | null>(null)

  const xDomain = domain(data.map((datum) => datum.x))
  const yDomain = domain(data.map((datum) => datum.y))
  const plotW = W - PAD_L - PAD_R
  const plotH = H - PAD_T - PAD_B
  const xAt = (value: number) =>
    PAD_L + ((value - xDomain.min) / (xDomain.max - xDomain.min)) * plotW
  const yAt = (value: number) =>
    PAD_T + plotH - ((value - yDomain.min) / (yDomain.max - yDomain.min)) * plotH
  const xTicks = [xDomain.min, (xDomain.min + xDomain.max) / 2, xDomain.max]
  const yTicks = [yDomain.min, (yDomain.min + yDomain.max) / 2, yDomain.max]
  const maxSize = Math.max(1, ...data.map((datum) => Math.max(0, datum.size)))
  const radiusFor = (sizeValue: number) =>
    6 + 14 * Math.sqrt(Math.max(0, sizeValue) / maxSize)

  const active = highlighted !== null ? data[highlighted] : undefined
  const readout = active
    ? `${active.label} · X ${formatValue(active.x)} · Y ${formatValue(active.y)} · SIZE ${formatValue(active.size)}`
    : `${data.length} POINTS`
  const label = ariaLabel ?? (title ? `${title} bubble chart. ${readout}` : `Bubble chart. ${readout}`)

  const setActive = (index: number | null) => setHighlighted(index)

  return (
    <div
      data-slot="bubble-chart"
      data-highlighted-index={highlighted ?? undefined}
      className={cn(bubbleChartVariants({ variant, size }), className)}
      {...props}
    >
      {title ? (
        <div className="flex min-w-0 items-baseline justify-between gap-3">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground">{readout}</p>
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
            data-slot="bubble-chart-svg"
          >
            {yTicks.map((tick) => {
              const y = yAt(tick)
              return (
                <g key={`y-${tick}`}>
                  <line
                    x1={PAD_L}
                    x2={W - PAD_R}
                    y1={y}
                    y2={y}
                    stroke="var(--border)"
                    strokeWidth={0.6}
                    opacity={0.55}
                  />
                  <text
                    x={PAD_L - 6}
                    y={y + 3}
                    textAnchor="end"
                    fontSize={8}
                    className="fill-muted-foreground font-dotmatrix"
                  >
                    {formatValue(Math.round(tick * 10) / 10)}
                  </text>
                </g>
              )
            })}
            {xTicks.map((tick) => {
              const x = xAt(tick)
              return (
                <g key={`x-${tick}`}>
                  <line
                    x1={x}
                    x2={x}
                    y1={PAD_T}
                    y2={PAD_T + plotH}
                    stroke="var(--border)"
                    strokeWidth={0.6}
                    opacity={0.55}
                  />
                  <text
                    x={x}
                    y={H - 10}
                    textAnchor="middle"
                    fontSize={8}
                    className="fill-muted-foreground font-dotmatrix"
                  >
                    {formatValue(Math.round(tick * 10) / 10)}
                  </text>
                </g>
              )
            })}
            <rect
              x={PAD_L}
              y={PAD_T}
              width={plotW}
              height={plotH}
              fill="none"
              stroke="var(--border)"
              strokeWidth={1}
            />
            {data.map((datum, index) => {
              const isActive = highlighted === index
              const dimmed = highlighted !== null && !isActive
              const cx = xAt(datum.x)
              const cy = yAt(datum.y)
              return (
                <g
                  key={`${datum.label}-${index}`}
                  data-point={index}
                  data-highlighted={isActive || undefined}
                  tabIndex={0}
                  role="button"
                  aria-label={`${datum.label}: x ${formatValue(datum.x)}, y ${formatValue(datum.y)}, size ${formatValue(datum.size)}`}
                  onMouseOver={() => setActive(index)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(index)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault()
                      setActive(index)
                    }
                  }}
                  className="cursor-pointer transition-opacity duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
                  opacity={dimmed ? 0.4 : 1}
                >
                  <circle cx={cx} cy={cy} r={radiusFor(datum.size) + 10} fill="transparent" />
                  <circle
                    cx={cx}
                    cy={cy}
                    r={radiusFor(datum.size) + (isActive ? 2 : 0)}
                    fill={colorAt(datum, index)}
                    fillOpacity={isActive ? 0.9 : 0.65}
                    stroke={colorAt(datum, index)}
                    strokeWidth={1.5}
                    style={{ transitionDelay: `${Math.min(index * 24, 240)}ms` }}
                    className="motion-safe:transition-[r] motion-safe:duration-300 motion-safe:ease-[var(--ease-smooth)] motion-reduce:transition-none"
                  />
                  {isActive || data.length <= 6 ? (
                    <text
                      x={cx}
                      y={cy + radiusFor(datum.size) + 12}
                      textAnchor="middle"
                      fontSize={8.5}
                      className={cn(
                        "font-dotmatrix",
                        isActive ? "fill-foreground" : "fill-muted-foreground",
                      )}
                    >
                      {truncate(datum.label, 12)}
                    </text>
                  ) : null}
                </g>
              )
            })}
          </svg>
          <ul className="sr-only">
            {data.map((datum, index) => (
              <li key={`${datum.label}-${index}`}>
                {datum.label}: x {formatValue(datum.x)}, y {formatValue(datum.y)}, size{" "}
                {formatValue(datum.size)}
              </li>
            ))}
          </ul>
          {showLegend ? (
            <div className="flex flex-wrap items-center gap-1.5" aria-label="Bubble chart legend">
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
                  className="inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-md px-2 py-1 text-xs font-normal text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
                >
                  <span
                    aria-hidden
                    className="size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: colorAt(datum, index) }}
                  />
                  <span className="truncate">{truncate(datum.label, 18)}</span>
                  <span className="font-dotmatrix">
                    {`${formatValue(datum.x)}, ${formatValue(datum.y)} · ${formatValue(datum.size)}`}
                  </span>
                </button>
              ))}
            </div>
          ) : null}
        </>
      )}
    </div>
  )
}

export { BubbleChart }
