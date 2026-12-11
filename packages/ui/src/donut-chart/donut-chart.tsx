import { useEffect, useState } from "react"

import { cn } from "@kumi/utils"

import { donutChartVariants, type DonutChartVariantProps } from "./donut-chart.variants"
import type { DonutChartDatum, DonutChartProps } from "./donut-chart.types"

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

function colorAt(datum: DonutChartDatum, index: number) {
  return datum.color ?? PALETTE[index % PALETTE.length]
}

function truncate(label: string, max: number) {
  return label.length > max ? `${label.slice(0, Math.max(0, max - 1))}…` : label
}

const W = 320
const H = 210
const CX = 160
const CY = 105
const R = 76
const STROKE = 24
const GAP = 2

function polar(radius: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180
  return { x: CX + radius * Math.cos(rad), y: CY + radius * Math.sin(rad) }
}

function arcPath(startAngle: number, endAngle: number) {
  const sweep = endAngle - startAngle
  if (sweep >= 359.99) {
    return `M ${CX - R} ${CY} a ${R} ${R} 0 1 0 ${R * 2} 0 a ${R} ${R} 0 1 0 ${-R * 2} 0`
  }
  const start = polar(R, startAngle)
  const end = polar(R, endAngle)
  const large = sweep > 180 ? 1 : 0
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${R} ${R} 0 ${large} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`
}

function DonutChart({
  data,
  title,
  ariaLabel,
  showLegend = true,
  formatValue = (value: number) => value.toLocaleString(undefined, { maximumFractionDigits: 1 }),
  centerLabel = "Total",
  variant,
  size,
  className,
  children,
  ...props
}: DonutChartProps & DonutChartVariantProps) {
  const [highlighted, setHighlighted] = useState<number | null>(null)
  const [mounted, setMounted] = useState<boolean>(
    () =>
      typeof window !== "undefined" &&
      !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  )

  useEffect(() => {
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
    return { datum, pct, start, end }
  })

  const active = highlighted !== null ? data[highlighted] : undefined
  const readout = active
    ? `${active.label} · ${formatValue(active.value)} · ${pctOf(active.value).toFixed(1)}%`
    : `TOTAL ${formatValue(total)}`
  const label = ariaLabel ?? (title ? `${title} donut chart. ${readout}` : `Donut chart. ${readout}`)
  const centerValue = active ? formatValue(active.value) : formatValue(total)
  const centerCaption = active
    ? `${truncate(active.label, 16)} · ${pctOf(active.value).toFixed(1)}%`
    : centerLabel

  const setActive = (index: number | null) => setHighlighted(index)

  return (
    <div
      data-slot="donut-chart"
      data-highlighted-index={highlighted ?? undefined}
      className={cn(donutChartVariants({ variant, size }), className)}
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
          <div className="relative w-full">
            <svg
              role="img"
              aria-label={label}
              viewBox={`0 0 ${W} ${H}`}
              className="h-auto w-full"
              data-slot="donut-chart-svg"
            >
              <circle cx={CX} cy={CY} r={R} fill="none" stroke="var(--muted)" strokeWidth={STROKE} opacity={0.35} />
              {slices.map((slice, index) => {
                const isActive = highlighted === index
                const dimmed = highlighted !== null && !isActive
                const start = slices.length > 1 ? slice.start + GAP / 2 : slice.start
                const end = slices.length > 1 ? slice.end - GAP / 2 : slice.end
                if (end - start <= 0.5) return null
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
                    style={{ transitionDelay: mounted ? undefined : `${Math.min(index * 40, 240)}ms` }}
                    opacity={mounted ? (dimmed ? 0.4 : 1) : 0}
                  >
                    <path
                      d={arcPath(start, end)}
                      fill="none"
                      stroke={colorAt(slice.datum, index)}
                      strokeWidth={isActive ? STROKE + 5 : STROKE}
                      strokeLinecap="butt"
                      className="motion-safe:transition-[stroke-width] motion-safe:duration-200 motion-safe:ease-[var(--ease-snappy)] motion-reduce:transition-none"
                    />
                  </g>
                )
              })}
            </svg>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-0.5 px-16 text-center">
              <p className="font-dotmatrix text-2xl font-normal text-foreground">{centerValue}</p>
              <p className="max-w-full truncate text-xs font-normal text-muted-foreground">
                {centerCaption}
              </p>
            </div>
          </div>
          <ul className="sr-only">
            {slices.map((slice, index) => (
              <li key={`${slice.datum.label}-${index}`}>
                {slice.datum.label}: {formatValue(slice.datum.value)} ({slice.pct.toFixed(1)}%)
              </li>
            ))}
          </ul>
          {showLegend ? (
            <div className="flex flex-wrap items-center gap-1.5" aria-label="Donut chart legend">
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
                  className="inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-md px-2 py-1 text-xs font-normal text-muted-foreground transition-[color,background-color,opacity,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none aria-pressed:bg-accent aria-pressed:text-foreground"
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

export { DonutChart }
