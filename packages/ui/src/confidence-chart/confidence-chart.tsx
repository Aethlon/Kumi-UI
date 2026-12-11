import * as React from "react"

import { cn } from "@kumi/utils"

import type { ConfidenceChartProps } from "./confidence-chart.types"
import {
  confidenceChartVariants,
  type ConfidenceChartVariantProps,
} from "./confidence-chart.variants"

const WIDTH = 560
const HEIGHT = 240
const PAD_L = 44
const PAD_R = 16
const PAD_T = 22
const PAD_B = 32
const PLOT_W = WIDTH - PAD_L - PAD_R
const PLOT_H = HEIGHT - PAD_T - PAD_B

function formatValue(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

/*
 * ConfidenceChart — a band between lower and upper bounds with the mean
 * drawn through it. Hovering a point reads mean, interval and width, so
 * uncertainty is always numbers, never just band shading.
 */
function ConfidenceChart({
  data,
  title = "Confidence",
  unit = "",
  emptyLabel = "No data to plot yet.",
  variant,
  size,
  className,
  ...props
}: ConfidenceChartProps & ConfidenceChartVariantProps) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)

  const { minValue, maxValue } = React.useMemo(() => {
    const values = data.flatMap((point) => [point.mean, point.lower, point.upper])
    const rawMin = Math.min(0, ...values)
    const rawMax = Math.max(...values)
    const span = rawMax - rawMin || 1
    return { minValue: rawMin - span * 0.08, maxValue: rawMax + span * 0.14 }
  }, [data])

  const widest = data.reduce(
    (best, point) => {
      const width = point.upper - point.lower
      return !best || width > best.upper - best.lower ? point : best
    },
    undefined as (typeof data)[number] | undefined,
  )

  function xFor(index: number) {
    if (data.length <= 1) return PAD_L + PLOT_W / 2
    return PAD_L + (index / (data.length - 1)) * PLOT_W
  }
  function yFor(value: number) {
    return PAD_T + PLOT_H - ((value - minValue) / (maxValue - minValue)) * PLOT_H
  }

  const bandPath =
    data.length > 0
      ? `M${data
          .map((point, index) => `${xFor(index).toFixed(1)} ${yFor(point.upper).toFixed(1)}`)
          .join(" L")} L${[...data]
          .reverse()
          .map((point, reverseIndex) => {
            const index = data.length - 1 - reverseIndex
            return `${xFor(index).toFixed(1)} ${yFor(point.lower).toFixed(1)}`
          })
          .join(" L")} Z`
      : ""
  const meanPath = data
    .map((point, index) => `${index === 0 ? "M" : "L"}${xFor(index).toFixed(1)} ${yFor(point.mean).toFixed(1)}`)
    .join(" ")
  const upperPath = data
    .map((point, index) => `${index === 0 ? "M" : "L"}${xFor(index).toFixed(1)} ${yFor(point.upper).toFixed(1)}`)
    .join(" ")
  const lowerPath = data
    .map((point, index) => `${index === 0 ? "M" : "L"}${xFor(index).toFixed(1)} ${yFor(point.lower).toFixed(1)}`)
    .join(" ")

  const active = activeIndex !== null ? data[activeIndex] : undefined

  return (
    <div
      data-slot="confidence-chart"
      className={cn(confidenceChartVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {data.length} POINTS
          {widest
            ? ` · WIDEST ${widest.label} ±${formatValue((widest.upper - widest.lower) / 2)}`
            : ""}
        </p>
      </div>

      {data.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
      ) : (
        <>
          <div className="overflow-x-auto" onMouseLeave={() => setActiveIndex(null)}>
            <svg
              viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
              role="img"
              aria-label={`${title}: ${data.length} points with confidence bands${widest ? `, widest at ${widest.label}` : ""}`}
              className="h-auto min-w-[30rem] w-full"
            >
              {[0, 0.5, 1].map((fraction) => {
                const value = minValue + (maxValue - minValue) * fraction
                const y = yFor(value)
                return (
                  <g key={fraction}>
                    <line
                      x1={PAD_L}
                      y1={y}
                      x2={WIDTH - PAD_R}
                      y2={y}
                      stroke="var(--border)"
                      strokeDasharray="2 5"
                      opacity={0.7}
                    />
                    <text
                      x={PAD_L - 8}
                      y={y + 3}
                      textAnchor="end"
                      fill="var(--muted-foreground)"
                      fontSize={10}
                      style={{ fontFamily: "var(--font-dotmatrix)" }}
                    >
                      {formatValue(value)}
                    </text>
                  </g>
                )
              })}

              {bandPath ? (
                <path d={bandPath} fill="var(--brand)" fillOpacity={0.14} className="s02-overlay-in" />
              ) : null}
              {data.length > 1 ? (
                <>
                  <path
                    d={upperPath}
                    fill="none"
                    stroke="var(--muted-foreground)"
                    strokeWidth={1.2}
                    strokeDasharray="4 3"
                    opacity={0.8}
                    className="s02-overlay-in"
                    style={{ animationDelay: "60ms" }}
                  />
                  <path
                    d={lowerPath}
                    fill="none"
                    stroke="var(--muted-foreground)"
                    strokeWidth={1.2}
                    strokeDasharray="4 3"
                    opacity={0.8}
                    className="s02-overlay-in"
                    style={{ animationDelay: "60ms" }}
                  />
                  <path
                    d={meanPath}
                    fill="none"
                    stroke="var(--brand)"
                    strokeWidth={2}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    className="s02-overlay-in"
                    style={{ animationDelay: "120ms" }}
                  />
                </>
              ) : null}

              {data.map((point, index) => {
                const isActive = index === activeIndex
                const x = xFor(index)
                return (
                  <g key={`${point.label}-${index}`}>
                    <line
                      x1={x}
                      y1={yFor(point.lower)}
                      x2={x}
                      y2={yFor(point.upper)}
                      stroke="var(--brand)"
                      strokeWidth={isActive ? 2 : 1}
                      opacity={isActive ? 0.9 : 0.45}
                      pointerEvents="none"
                      className="transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                    />
                    <circle
                      cx={x}
                      cy={yFor(point.mean)}
                      r={12}
                      fill="transparent"
                      tabIndex={0}
                      role="button"
                      aria-label={`${point.label}: mean ${formatValue(point.mean)}${unit}, interval ${formatValue(point.lower)} to ${formatValue(point.upper)}`}
                      className="cursor-pointer outline-none"
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      onBlur={() => setActiveIndex(null)}
                    >
                      <title>{`${point.label} · ${formatValue(point.mean)}${unit}`}</title>
                    </circle>
                    <circle
                      cx={x}
                      cy={yFor(point.mean)}
                      r={isActive ? 5.5 : 4}
                      fill="var(--brand)"
                      stroke="var(--card)"
                      strokeWidth={1.5}
                      pointerEvents="none"
                      className="transition-all duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                    />
                    <text
                      x={x}
                      y={HEIGHT - 10}
                      textAnchor="middle"
                      fill="var(--muted-foreground)"
                      fontSize={11}
                      pointerEvents="none"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {point.label}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          <div aria-live="polite" className="min-h-10">
            {active ? (
              <p
                key={active.label}
                className="s02-overlay-in flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5"
              >
                <span className="text-sm font-normal text-foreground">{active.label}</span>
                <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  MEAN {formatValue(active.mean)}
                  {unit ? ` ${unit.toUpperCase()}` : ""}
                </span>
                <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  {formatValue(active.lower)}–{formatValue(active.upper)}
                  {unit ? ` ${unit.toUpperCase()}` : ""}
                </span>
                <span className="font-dotmatrix text-xs text-brand tabular-nums">
                  WIDTH {formatValue(active.upper - active.lower)}
                  {unit ? ` ${unit.toUpperCase()}` : ""}
                </span>
              </p>
            ) : (
              <p className="text-xs font-normal text-muted-foreground">
                Hover or focus a point to read its mean and interval.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden className="h-0 w-5 border-t-2 border-brand" />
              <span className="font-dotmatrix text-xs text-muted-foreground uppercase">Mean</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden className="size-2.5 rounded-sm bg-brand/20 ring-1 ring-brand/40" />
              <span className="font-dotmatrix text-xs text-muted-foreground uppercase">
                Confidence band
              </span>
            </span>
          </div>
        </>
      )}
    </div>
  )
}

export { ConfidenceChart }
