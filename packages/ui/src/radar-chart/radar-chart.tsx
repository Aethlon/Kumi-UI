import { useEffect, useState } from "react"

import { cn } from "@kumi/utils"

import { radarChartVariants, type RadarChartVariantProps } from "./radar-chart.variants"
import type { RadarChartDatum, RadarChartProps } from "./radar-chart.types"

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

function colorAt(datum: RadarChartDatum, index: number) {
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
const H = 214
const CX = 160
const CY = 107
const R = 64
const RINGS = [0.25, 0.5, 0.75, 1]

function polar(radius: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: CX + radius * Math.cos(rad), y: CY + radius * Math.sin(rad) }
}

function RadarChart({
  data,
  title,
  ariaLabel,
  showLegend = true,
  formatValue = (value: number) => value.toLocaleString(undefined, { maximumFractionDigits: 1 }),
  max,
  variant,
  size,
  className,
  children,
  ...props
}: RadarChartProps & RadarChartVariantProps) {
  const [highlighted, setHighlighted] = useState<number | null>(null)
  /* Mount reveal: the data polygon and vertices fade in once, staggered
     <=250ms, then track highlight changes with the same eased tween. */
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    if (typeof window.requestAnimationFrame !== "function") {
      setMounted(true)
      return undefined
    }
    const frame = window.requestAnimationFrame(() => setMounted(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const scaleMax = max && max > 0 ? max : niceCeil(Math.max(0, ...data.map((datum) => datum.value)))
  const angleAt = (index: number) => (360 / Math.max(1, data.length)) * index
  const pointAt = (index: number, fraction: number) => polar(R * fraction, angleAt(index))
  const polygon = data
    .map((datum, index) => {
      const point = pointAt(index, Math.min(1, Math.max(0, datum.value) / scaleMax))
      return `${point.x.toFixed(1)},${point.y.toFixed(1)}`
    })
    .join(" ")

  const active = highlighted !== null ? data[highlighted] : undefined
  const readout = active
    ? `${active.label} · ${formatValue(active.value)} / ${formatValue(scaleMax)}`
    : `${data.length} AXES · MAX ${formatValue(scaleMax)}`
  const label = ariaLabel ?? (title ? `${title} radar chart. ${readout}` : `Radar chart. ${readout}`)

  const setActive = (index: number | null) => setHighlighted(index)

  return (
    <div
      data-slot="radar-chart"
      data-highlighted-index={highlighted ?? undefined}
      className={cn(radarChartVariants({ variant, size }), className)}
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
            data-slot="radar-chart-svg"
          >
            {RINGS.map((fraction) => (
              <polygon
                key={fraction}
                points={data
                  .map((_, index) => {
                    const point = pointAt(index, fraction)
                    return `${point.x.toFixed(1)},${point.y.toFixed(1)}`
                  })
                  .join(" ")}
                fill="none"
                stroke="var(--border)"
                strokeWidth={fraction === 1 ? 1 : 0.6}
                opacity={fraction === 1 ? 1 : 0.7}
              />
            ))}
            {data.map((_, index) => {
              const outer = pointAt(index, 1)
              return (
                <line
                  key={index}
                  x1={CX}
                  x2={outer.x}
                  y1={CY}
                  y2={outer.y}
                  stroke="var(--border)"
                  strokeWidth={0.6}
                  opacity={0.7}
                />
              )
            })}
            {data.length > 2 ? (
              <polygon
                points={polygon}
                fill={colorAt(data[0], 0)}
                fillOpacity={highlighted === null ? 0.2 : 0.3}
                stroke={colorAt(data[0], 0)}
                strokeWidth={2}
                strokeLinejoin="round"
                className="transition-opacity duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
                style={{ opacity: mounted ? 1 : 0 }}
              />
            ) : null}
            {data.map((datum, index) => {
              const point = pointAt(index, Math.min(1, Math.max(0, datum.value) / scaleMax))
              const labelPoint = polar(R + 15, angleAt(index))
              const cos = Math.cos(((angleAt(index) - 90) * Math.PI) / 180)
              const anchor = cos > 0.3 ? "start" : cos < -0.3 ? "end" : "middle"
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
                  style={{
                    opacity: mounted ? (dimmed ? 0.5 : 1) : 0,
                    transitionDelay: `${Math.min(index * 50, 250)}ms`,
                  }}
                >
                  <circle cx={point.x} cy={point.y} r={11} fill="transparent" />
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={isActive ? 5 : 3.5}
                    fill={colorAt(datum, index)}
                    stroke="var(--card)"
                    strokeWidth={1.5}
                  />
                  <text
                    x={labelPoint.x}
                    y={labelPoint.y + 3}
                    textAnchor={anchor}
                    fontSize={8.5}
                    className={cn(
                      "font-dotmatrix",
                      isActive ? "fill-foreground" : "fill-muted-foreground",
                    )}
                  >
                    {truncate(datum.label, 10)}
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
            <div className="flex flex-wrap items-center gap-1.5" aria-label="Radar chart legend">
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
                  className={cn(
                    "inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-normal text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
                    highlighted === index && "bg-accent/60 text-foreground",
                  )}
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

export { RadarChart }
