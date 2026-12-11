import * as React from "react"

import { cn } from "@kumi/utils"

import type { SignalChartProps } from "./signal-chart.types"
import { signalChartVariants, type SignalChartVariantProps } from "./signal-chart.variants"

const WIDTH = 560
const HEIGHT = 240
const PAD_L = 44
const PAD_R = 16
const PAD_T = 22
const PAD_B = 32
const PLOT_W = WIDTH - PAD_L - PAD_R
const PLOT_H = HEIGHT - PAD_T - PAD_B

function formatValue(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(2)
}

/*
 * SignalChart — a line against a dashed threshold. Points above the
 * threshold are rose, below are brand; the readout always spells out
 * ABOVE or BELOW so color is never the only signal.
 */
function SignalChart({
  data,
  threshold,
  thresholdLabel = "Threshold",
  title = "Signal",
  unit = "",
  emptyLabel = "No data to plot yet.",
  variant,
  size,
  className,
  ...props
}: SignalChartProps & SignalChartVariantProps) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const { minValue, maxValue } = React.useMemo(() => {
    const values = data.map((point) => point.value)
    const rawMin = Math.min(0, threshold, ...values)
    const rawMax = Math.max(threshold, ...values)
    const span = rawMax - rawMin || 1
    return { minValue: rawMin - span * 0.08, maxValue: rawMax + span * 0.14 }
  }, [data, threshold])

  const aboveCount = data.filter((point) => point.value > threshold).length

  function xFor(index: number) {
    if (data.length <= 1) return PAD_L + PLOT_W / 2
    return PAD_L + (index / (data.length - 1)) * PLOT_W
  }

  function yFor(value: number) {
    return PAD_T + PLOT_H - ((value - minValue) / (maxValue - minValue)) * PLOT_H
  }

  const linePath = data
    .map((point, index) => `${index === 0 ? "M" : "L"}${xFor(index).toFixed(1)} ${yFor(point.value).toFixed(1)}`)
    .join(" ")
  const thresholdY = yFor(threshold)
  const active = activeIndex !== null ? data[activeIndex] : undefined

  return (
    <div
      data-slot="signal-chart"
      data-mounted={mounted || undefined}
      className={cn(signalChartVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {data.length} POINTS · {aboveCount} ABOVE
        </p>
      </div>

      {data.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
      ) : (
        <>
          <div
            className="overflow-x-auto overscroll-contain"
            onMouseLeave={() => setActiveIndex(null)}
          >
            <svg
              viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
              role="img"
              aria-label={`${title}: ${data.length} points against a threshold of ${formatValue(threshold)}${unit}, ${aboveCount} above it`}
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

              <line
                x1={PAD_L}
                y1={thresholdY}
                x2={WIDTH - PAD_R}
                y2={thresholdY}
                stroke="var(--rx-amber)"
                strokeWidth={1.4}
                strokeDasharray="6 4"
              />
              <text
                x={WIDTH - PAD_R}
                y={thresholdY - 6}
                textAnchor="end"
                fill="var(--rx-amber)"
                fontSize={10}
                pointerEvents="none"
                style={{ fontFamily: "var(--font-dotmatrix)" }}
              >
                {thresholdLabel.toUpperCase()} {formatValue(threshold)}
                {unit ? ` ${unit.toUpperCase()}` : ""}
              </text>

              {data.length > 1 ? (
                <path
                  d={linePath}
                  fill="none"
                  stroke="var(--brand)"
                  strokeWidth={2}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={1}
                  style={{
                    strokeDashoffset: mounted ? 0 : 1,
                    transition: "stroke-dashoffset 300ms var(--ease-smooth)",
                  }}
                  className="motion-reduce:transition-none"
                />
              ) : null}

              {data.map((point, index) => {
                const above = point.value > threshold
                const isActive = index === activeIndex
                return (
                  <g key={`${point.label}-${index}`}>
                    <circle
                      cx={xFor(index)}
                      cy={yFor(point.value)}
                      r={11}
                      fill="transparent"
                      tabIndex={0}
                      role="button"
                      aria-label={`${point.label}: ${formatValue(point.value)}${unit}, ${above ? "above" : "below"} threshold`}
                      className="cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-ring"
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      onBlur={() => setActiveIndex(null)}
                    >
                      <title>{`${point.label} · ${formatValue(point.value)}${unit}`}</title>
                    </circle>
                    <circle
                      cx={xFor(index)}
                      cy={yFor(point.value)}
                      r={isActive ? 5.5 : 4}
                      fill={above ? "var(--rx-rose)" : "var(--brand)"}
                      stroke="var(--card)"
                      strokeWidth={1.5}
                      pointerEvents="none"
                      className="transition-all duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                    />
                    <text
                      x={xFor(index)}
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
              <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <span
                  key={`${active.label}-${active.value}`}
                  className="inline-flex items-baseline gap-x-2.5 animate-[s02-fade-in_180ms_var(--ease-snappy)] motion-reduce:animate-none"
                >
                  <span className="text-sm font-normal text-foreground">{active.label}</span>
                <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  {formatValue(active.value)}
                  {unit ? ` ${unit.toUpperCase()}` : ""}
                </span>
                <span
                  className={cn(
                    "font-dotmatrix text-xs uppercase",
                    active.value > threshold ? "text-rx-rose" : "text-brand",
                  )}
                >
                  {active.value > threshold ? "Above" : "Below"} threshold
                  </span>
                </span>
              </p>
            ) : (
              <p className="text-xs font-normal text-muted-foreground">
                Hover or focus a point to check it against the threshold.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden className="size-2 rounded-full bg-brand" />
              <span className="font-dotmatrix text-xs text-muted-foreground uppercase">Below</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden className="size-2 rounded-full bg-rx-rose" />
              <span className="font-dotmatrix text-xs text-muted-foreground uppercase">Above</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden className="h-0 w-5 border-t-2 border-dashed border-rx-amber" />
              <span className="font-dotmatrix text-xs text-muted-foreground uppercase">
                {thresholdLabel}
              </span>
            </span>
          </div>
        </>
      )}
    </div>
  )
}

export { SignalChart }
