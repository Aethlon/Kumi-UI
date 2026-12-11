import * as React from "react"

import { cn } from "@kumi/utils"

import type { ForecastChartProps } from "./forecast-chart.types"
import { forecastChartVariants, type ForecastChartVariantProps } from "./forecast-chart.variants"

const WIDTH = 560
const HEIGHT = 240
const PAD_L = 44
const PAD_R = 16
const PAD_T = 24
const PAD_B = 32
const PLOT_W = WIDTH - PAD_L - PAD_R
const PLOT_H = HEIGHT - PAD_T - PAD_B

function formatValue(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

/*
 * ForecastChart — solid actuals, dashed forecast with an uncertainty
 * band, and a divider where observation becomes projection. Hovering a
 * forecast point reads its interval; the band is never the only signal.
 */
function ForecastChart({
  actual,
  forecast,
  title = "Forecast",
  unit = "",
  emptyLabel = "No data to plot yet.",
  variant,
  size,
  className,
  ...props
}: ForecastChartProps & ForecastChartVariantProps) {
  const [activeId, setActiveId] = React.useState<string | null>(null)

  const allLabels = React.useMemo(
    () => [...actual.map((point) => point.label), ...forecast.map((point) => point.label)],
    [actual, forecast],
  )

  const { minValue, maxValue } = React.useMemo(() => {
    const values = [
      ...actual.map((point) => point.value),
      ...forecast.flatMap((point) => [point.value, point.lower, point.upper]),
    ]
    const rawMin = Math.min(0, ...values)
    const rawMax = Math.max(...values)
    const span = rawMax - rawMin || 1
    return { minValue: rawMin - span * 0.08, maxValue: rawMax + span * 0.14 }
  }, [actual, forecast])

  const total = allLabels.length
  function xFor(index: number) {
    if (total <= 1) return PAD_L + PLOT_W / 2
    return PAD_L + (index / (total - 1)) * PLOT_W
  }
  function yFor(value: number) {
    return PAD_T + PLOT_H - ((value - minValue) / (maxValue - minValue)) * PLOT_H
  }

  const lastActual = actual[actual.length - 1]
  const junctionIndex = actual.length - 1
  const bandPath =
    forecast.length === 0 || !lastActual
      ? ""
      : `M${xFor(junctionIndex).toFixed(1)} ${yFor(lastActual.value).toFixed(1)} ${forecast
          .map(
            (point, offset) =>
              `L${xFor(junctionIndex + 1 + offset).toFixed(1)} ${yFor(point.upper).toFixed(1)}`,
          )
          .join(" ")} ${[...forecast]
          .reverse()
          .map((point, reverseIndex) => {
            const offset = forecast.length - 1 - reverseIndex
            return `L${xFor(junctionIndex + 1 + offset).toFixed(1)} ${yFor(point.lower).toFixed(1)}`
          })
          .join(" ")} Z`

  const forecastPath =
    forecast.length === 0 || !lastActual
      ? ""
      : `M${xFor(junctionIndex).toFixed(1)} ${yFor(lastActual.value).toFixed(1)} ${forecast
          .map(
            (point, offset) =>
              `L${xFor(junctionIndex + 1 + offset).toFixed(1)} ${yFor(point.value).toFixed(1)}`,
          )
          .join(" ")}`

  const actualPath = actual
    .map((point, index) => `${index === 0 ? "M" : "L"}${xFor(index).toFixed(1)} ${yFor(point.value).toFixed(1)}`)
    .join(" ")

  const activeActual = activeId?.startsWith("a:") ? actual[Number(activeId.slice(2))] : undefined
  const activeForecast = activeId?.startsWith("f:") ? forecast[Number(activeId.slice(2))] : undefined

  const nextForecast = forecast[0]
  const empty = actual.length === 0 && forecast.length === 0

  return (
    <div
      data-slot="forecast-chart"
      className={cn(forecastChartVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {actual.length} ACTUAL · {forecast.length} FORECAST
        </p>
      </div>

      {empty ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
      ) : (
        <>
          <div className="overflow-x-auto" onMouseLeave={() => setActiveId(null)}>
            <svg
              viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
              role="img"
              aria-label={`${title}: ${actual.length} actual points then ${forecast.length} forecast points${nextForecast ? `, next forecast ${nextForecast.label} at ${formatValue(nextForecast.value)}${unit}` : ""}`}
              className="s02-list-in h-auto min-w-[30rem] w-full"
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

              {bandPath ? <path d={bandPath} fill="var(--brand)" fillOpacity={0.12} /> : null}

              {forecast.length > 0 && junctionIndex >= 0 ? (
                <>
                  <line
                    x1={xFor(junctionIndex)}
                    y1={PAD_T - 6}
                    x2={xFor(junctionIndex)}
                    y2={PAD_T + PLOT_H}
                    stroke="var(--muted-foreground)"
                    strokeDasharray="3 4"
                    opacity={0.8}
                  />
                  <text
                    x={xFor(junctionIndex) + 6}
                    y={PAD_T + 2}
                    fill="var(--muted-foreground)"
                    fontSize={10}
                    pointerEvents="none"
                    style={{ fontFamily: "var(--font-dotmatrix)" }}
                  >
                    FORECAST
                  </text>
                </>
              ) : null}

              {actual.length > 1 ? (
                <path
                  d={actualPath}
                  fill="none"
                  stroke="var(--brand)"
                  strokeWidth={2}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              ) : null}
              {forecastPath ? (
                <path
                  d={forecastPath}
                  fill="none"
                  stroke="var(--rx-sky)"
                  strokeWidth={2}
                  strokeDasharray="6 4"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              ) : null}

              {actual.map((point, index) => {
                const isActive = activeId === `a:${index}`
                return (
                  <g key={`a-${point.label}-${index}`}>
                    <circle
                      cx={xFor(index)}
                      cy={yFor(point.value)}
                      r={16}
                      fill="transparent"
                      tabIndex={0}
                      role="button"
                      aria-label={`${point.label}: ${formatValue(point.value)}${unit}, actual`}
                      className="cursor-pointer outline-none"
                      onMouseEnter={() => setActiveId(`a:${index}`)}
                      onFocus={() => setActiveId(`a:${index}`)}
                      onBlur={() => setActiveId(null)}
                    >
                      <title>{`${point.label} · ${formatValue(point.value)}${unit} (actual)`}</title>
                    </circle>
                    <circle
                      cx={xFor(index)}
                      cy={yFor(point.value)}
                      r={isActive ? 5.5 : 4}
                      fill="var(--brand)"
                      stroke="var(--card)"
                      strokeWidth={1.5}
                      pointerEvents="none"
                      className="transition-all duration-200 ease-[var(--ease-snappy)]"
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

              {forecast.map((point, offset) => {
                const index = junctionIndex + 1 + offset
                const isActive = activeId === `f:${offset}`
                return (
                  <g key={`f-${point.label}-${offset}`}>
                    <circle
                      cx={xFor(index)}
                      cy={yFor(point.value)}
                      r={16}
                      fill="transparent"
                      tabIndex={0}
                      role="button"
                      aria-label={`${point.label}: forecast ${formatValue(point.value)}${unit}, range ${formatValue(point.lower)} to ${formatValue(point.upper)}`}
                      className="cursor-pointer outline-none"
                      onMouseEnter={() => setActiveId(`f:${offset}`)}
                      onFocus={() => setActiveId(`f:${offset}`)}
                      onBlur={() => setActiveId(null)}
                    >
                      <title>{`${point.label} · ${formatValue(point.value)}${unit} (forecast)`}</title>
                    </circle>
                    <circle
                      cx={xFor(index)}
                      cy={yFor(point.value)}
                      r={isActive ? 5.5 : 4}
                      fill="var(--rx-sky)"
                      stroke="var(--card)"
                      strokeWidth={1.5}
                      pointerEvents="none"
                      className="transition-all duration-200 ease-[var(--ease-snappy)]"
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
            {activeForecast ? (
              <p key={`f:${activeForecast.label}`} className="s02-overlay-in flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <span className="text-sm font-normal text-foreground">{activeForecast.label}</span>
                <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  {formatValue(activeForecast.value)}
                  {unit ? ` ${unit.toUpperCase()}` : ""}
                </span>
                <span className="font-dotmatrix text-xs text-rx-sky uppercase">Forecast</span>
                <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  {formatValue(activeForecast.lower)}–{formatValue(activeForecast.upper)}
                  {unit ? ` ${unit.toUpperCase()}` : ""}
                </span>
              </p>
            ) : activeActual ? (
              <p key={`a:${activeActual.label}`} className="s02-overlay-in flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <span className="text-sm font-normal text-foreground">{activeActual.label}</span>
                <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  {formatValue(activeActual.value)}
                  {unit ? ` ${unit.toUpperCase()}` : ""}
                </span>
                <span className="font-dotmatrix text-xs text-brand uppercase">Actual</span>
              </p>
            ) : (
              <p className="text-xs font-normal text-muted-foreground">
                Hover a point — forecast points read their range.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden className="h-0 w-5 border-t-2 border-brand" />
              <span className="font-dotmatrix text-xs text-muted-foreground uppercase">Actual</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden className="h-0 w-5 border-t-2 border-dashed border-rx-sky" />
              <span className="font-dotmatrix text-xs text-muted-foreground uppercase">Forecast</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden className="size-2.5 rounded-sm bg-brand/20 ring-1 ring-brand/40" />
              <span className="font-dotmatrix text-xs text-muted-foreground uppercase">Band</span>
            </span>
          </div>
        </>
      )}
    </div>
  )
}

export { ForecastChart }
