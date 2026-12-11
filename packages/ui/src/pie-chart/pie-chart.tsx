import { useEffect, useState } from "react"

import { cn } from "@kumi/utils"

import { pieChartVariants, type PieChartVariantProps } from "./pie-chart.variants"
import type { PieChartDatum, PieChartProps } from "./pie-chart.types"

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

function colorAt(datum: PieChartDatum, index: number) {
  return datum.color ?? PALETTE[index % PALETTE.length]
}

function truncate(label: string, max: number) {
  return label.length > max ? `${label.slice(0, Math.max(0, max - 1))}…` : label
}

const W = 320
const H = 210
const CX = 160
const CY = 105
const R = 84

function polar(radius: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: CX + radius * Math.cos(rad), y: CY + radius * Math.sin(rad) }
}

function slicePath(startAngle: number, endAngle: number) {
  const sweep = endAngle - startAngle
  if (sweep >= 359.99) {
    return `M ${CX - R} ${CY} a ${R} ${R} 0 1 0 ${R * 2} 0 a ${R} ${R} 0 1 0 ${-R * 2} 0`
  }
  const start = polar(R, startAngle)
  const end = polar(R, endAngle)
  const large = sweep > 180 ? 1 : 0
  return `M ${CX} ${CY} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${R} ${R} 0 ${large} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`
}

function PieChart({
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
}: PieChartProps & PieChartVariantProps) {
  const [highlighted, setHighlighted] = useState<number | null>(null)
  /* Mount reveal: slices fade in once, staggered <=250ms, then track the
     highlighted state with the same eased opacity tween. */
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    if (typeof window.requestAnimationFrame !== "function") {
      setMounted(true)
      return undefined
    }
    const frame = window.requestAnimationFrame(() => setMounted(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const total = data.reduce((sum, datum) => sum + Math.max(0, datum.value), 0)
  const pctOf = (value: number) => (total > 0 ? (Math.max(0, value) / total) * 100 : 0)
  let cursor = 0
  const slices = data.map((datum) => {
    const pct = pctOf(datum.value)
    const start = cursor
    const end = cursor + (pct / 100) * 360
    cursor = end
    return { datum, pct, start, end, mid: (start + end) / 2 }
  })

  const activeIndex = highlighted !== null ? highlighted : undefined
  const active = activeIndex !== undefined ? data[activeIndex] : undefined
  const readout = active
    ? `${active.label} · ${formatValue(active.value)} · ${pctOf(active.value).toFixed(1)}%`
    : `TOTAL ${formatValue(total)}`
  const label = ariaLabel ?? (title ? `${title} pie chart. ${readout}` : `Pie chart. ${readout}`)

  const setActive = (index: number | null) => setHighlighted(index)

  return (
    <div
      data-slot="pie-chart"
      data-highlighted-index={highlighted ?? undefined}
      className={cn(pieChartVariants({ variant, size }), className)}
      {...props}
    >
      {title ? (
        <div className="flex min-w-0 items-baseline justify-between gap-3">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground">{readout}</p>
        </div>
      ) : null}
      {children}
      {data.length === 0 || total === 0 ? (
        <p className="py-6 text-sm font-normal text-muted-foreground">No data to chart yet.</p>
      ) : (
        <>
          <svg
            role="img"
            aria-label={label}
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full"
            data-slot="pie-chart-svg"
          >
            {slices.map((slice, index) => {
              const isActive = highlighted === index
              const dimmed = highlighted !== null && !isActive
              const mid = polar(R + 14, slice.mid)
              const shift = polar(4, slice.mid)
              return (
                <g
                  key={`${slice.datum.label}-${index}`}
                  data-point={index}
                  data-highlighted={isActive || undefined}
                  tabIndex={0}
                  role="button"
                  aria-label={`${slice.datum.label}: ${formatValue(slice.datum.value)}, ${slice.pct.toFixed(1)}%`}
                  onMouseOver={() => setActive(index)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(index)}
                  onBlur={() => setActive(null)}
                  onClick={() => setActive(index)}
                  className="cursor-pointer transition-opacity duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:outline-2 focus-visible:outline-ring motion-reduce:transition-none"
                  style={{
                    opacity: mounted ? (dimmed ? 0.45 : 1) : 0,
                    transitionDelay: `${Math.min(index * 50, 250)}ms`,
                  }}
                >
                  <path
                    d={slicePath(slice.start, slice.end)}
                    fill={colorAt(slice.datum, index)}
                    stroke="var(--card)"
                    strokeWidth={2}
                    style={{
                      transform: isActive
                        ? `translate(${(shift.x - CX).toFixed(2)}px, ${(shift.y - CY).toFixed(2)}px)`
                        : "translate(0px, 0px)",
                    }}
                    className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-[var(--ease-snappy)] motion-reduce:transition-none"
                  />
                  {slice.pct >= 6 && slices.length > 1 ? (
                    <text
                      x={mid.x}
                      y={mid.y + 3}
                      textAnchor="middle"
                      fontSize={8.5}
                      className={cn(
                        "font-dotmatrix",
                        isActive ? "fill-foreground" : "fill-muted-foreground",
                      )}
                    >
                      {`${slice.pct.toFixed(0)}%`}
                    </text>
                  ) : null}
                </g>
              )
            })}
            <circle cx={CX} cy={CY} r={2.5} fill="var(--card)" />
          </svg>
          <ul className="sr-only">
            {slices.map((slice, index) => (
              <li key={`${slice.datum.label}-${index}`}>
                {slice.datum.label}: {formatValue(slice.datum.value)} ({slice.pct.toFixed(1)}%)
              </li>
            ))}
          </ul>
          {showLegend ? (
            <div className="flex flex-wrap items-center gap-1.5" aria-label="Pie chart legend">
              {slices.map((slice, index) => (
                <button
                  key={`${slice.datum.label}-${index}`}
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
                    style={{ backgroundColor: colorAt(slice.datum, index) }}
                  />
                  <span className="truncate">{truncate(slice.datum.label, 18)}</span>
                  <span className="font-dotmatrix">{`${slice.pct.toFixed(0)}%`}</span>
                </button>
              ))}
            </div>
          ) : null}
        </>
      )}
    </div>
  )
}

export { PieChart }
