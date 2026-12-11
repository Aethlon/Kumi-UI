import * as React from "react"

import { cn } from "@kumi/utils"

import type { AnomalyChartProps } from "./anomaly-chart.types"
import { anomalyChartVariants, type AnomalyChartVariantProps } from "./anomaly-chart.variants"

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
 * AnomalyChart — a normal line with flagged points ringed in rose and
 * marked with a diamond. The dashed line is the series mean. Hovering
 * an anomaly reads its note; counts are always stated in the legend.
 */
function AnomalyChart({
  data,
  title = "Anomalies",
  unit = "",
  emptyLabel = "No data to plot yet.",
  variant,
  size,
  className,
  ...props
}: AnomalyChartProps & AnomalyChartVariantProps) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)
  const [drawn, setDrawn] = React.useState(false)

  React.useEffect(() => {
    const frame = window.requestAnimationFrame(() => setDrawn(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])

  const { minValue, maxValue, mean } = React.useMemo(() => {
    const values = data.map((point) => point.value)
    const rawMin = Math.min(0, ...values)
    const rawMax = Math.max(...values)
    const span = rawMax - rawMin || 1
    const avg = values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0
    return { minValue: rawMin - span * 0.1, maxValue: rawMax + span * 0.16, mean: avg }
  }, [data])

  const anomalies = data.filter((point) => point.anomaly)
  const firstAnomalyIndex = data.findIndex((point) => point.anomaly)
  const effectiveIndex = activeIndex ?? (firstAnomalyIndex >= 0 ? firstAnomalyIndex : null)
  const active = effectiveIndex !== null ? data[effectiveIndex] : undefined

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

  return (
    <div
      data-slot="anomaly-chart"
      className={cn(anomalyChartVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {data.length} POINTS · {anomalies.length} ANOMAL{anomalies.length === 1 ? "Y" : "IES"}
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
              aria-label={`${title}: ${data.length} points, ${anomalies.length} anomalies flagged${anomalies[0] ? `, first at ${anomalies[0].label}` : ""}`}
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
                y1={yFor(mean)}
                x2={WIDTH - PAD_R}
                y2={yFor(mean)}
                stroke="var(--muted-foreground)"
                strokeDasharray="3 4"
                opacity={0.7}
              />
              <text
                x={WIDTH - PAD_R}
                y={yFor(mean) - 6}
                textAnchor="end"
                fill="var(--muted-foreground)"
                fontSize={10}
                pointerEvents="none"
                style={{ fontFamily: "var(--font-dotmatrix)" }}
              >
                MEAN {formatValue(mean)}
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
                  strokeDashoffset={drawn ? 0 : 1}
                  className="transition-[stroke-dashoffset] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
                />
              ) : null}

              {data.map((point, index) => {
                const isActive = index === effectiveIndex
                const x = xFor(index)
                const y = yFor(point.value)
                return (
                  <g
                    key={`${point.label}-${index}`}
                    className="s02-overlay-in"
                    style={{ animationDelay: `${Math.min(index * 30, 240)}ms` }}
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r={22}
                      fill="transparent"
                      stroke="transparent"
                      tabIndex={0}
                      role="button"
                      aria-label={`${point.label}: ${formatValue(point.value)}${unit}, ${point.anomaly ? "anomaly" : "normal"}`}
                      className="cursor-pointer outline-none focus-visible:[stroke:var(--brand)]"
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      onBlur={() => setActiveIndex(null)}
                    >
                      <title>{`${point.label} · ${formatValue(point.value)}${unit}`}</title>
                    </circle>
                    {point.anomaly ? (
                      <>
                        <circle
                          cx={x}
                          cy={y}
                          r={isActive ? 12 : 10}
                          fill="none"
                          stroke="var(--rx-rose)"
                          strokeWidth={1.6}
                          pointerEvents="none"
                          className="transition-[r,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                        />
                        <path
                          d={`M ${x} ${y - 26} L ${x + 6} ${y - 19} L ${x} ${y - 12} L ${x - 6} ${y - 19} Z`}
                          fill="var(--rx-rose)"
                          pointerEvents="none"
                        />
                      </>
                    ) : null}
                    <circle
                      cx={x}
                      cy={y}
                      r={point.anomaly ? (isActive ? 6 : 5) : isActive ? 5 : 3.5}
                      fill={point.anomaly ? "var(--rx-rose)" : "var(--brand)"}
                      stroke="var(--card)"
                      strokeWidth={1.5}
                      pointerEvents="none"
                      className="transition-[r,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                    />
                    <text
                      x={x}
                      y={HEIGHT - 10}
                      textAnchor="middle"
                      fill={point.anomaly ? "var(--foreground)" : "var(--muted-foreground)"}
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
              <div
                key={`${active.label}-${active.value}`}
                className="s02-overlay-in flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5"
              >
                <p className="text-sm font-normal text-foreground">{active.label}</p>
                <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  {formatValue(active.value)}
                  {unit ? ` ${unit.toUpperCase()}` : ""}
                </p>
                <p
                  className={cn(
                    "font-dotmatrix text-xs uppercase",
                    active.anomaly ? "text-rx-rose" : "text-brand",
                  )}
                >
                  {active.anomaly ? "Anomaly" : "Normal"}
                </p>
                {active.anomaly && active.note ? (
                  <p className="w-full text-xs font-normal text-muted-foreground">{active.note}</p>
                ) : null}
              </div>
            ) : (
              <p className="text-xs font-normal text-muted-foreground">
                No anomalies flagged in this window.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden className="size-2 rounded-full bg-brand" />
              <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums uppercase">
                Normal {data.length - anomalies.length}
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden className="size-2.5 rounded-full ring-2 ring-rx-rose" />
              <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums uppercase">
                Anomaly {anomalies.length}
              </span>
            </span>
          </div>
        </>
      )}
    </div>
  )
}

export { AnomalyChart }
