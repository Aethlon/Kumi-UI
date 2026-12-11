import * as React from "react"

import { cn } from "@kumi/utils"

import type { InsightChartProps } from "./insight-chart.types"
import { insightChartVariants, type InsightChartVariantProps } from "./insight-chart.variants"

const WIDTH = 560
const HEIGHT = 240
const PAD_L = 44
const PAD_R = 16
const PAD_T = 26
const PAD_B = 32
const PLOT_W = WIDTH - PAD_L - PAD_R
const PLOT_H = HEIGHT - PAD_T - PAD_B

function formatValue(value: number) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1)
}

/*
 * InsightChart — bars with amber diamond markers on the bars that carry
 * an insight. Hovering or focusing a bar dims the others and reads the
 * insight out under the chart; the marker is never the only signal.
 */
function InsightChart({
  data,
  title = "Insights",
  unit = "",
  emptyLabel = "No data to plot yet.",
  variant,
  size,
  className,
  ...props
}: InsightChartProps & InsightChartVariantProps) {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)
  const effectiveActive =
    activeIndex ?? data.findIndex((point) => point.highlight)

  const maxValue = React.useMemo(
    () => Math.max(1, ...data.map((point) => point.value)) * 1.12,
    [data],
  )
  const insightCount = data.filter((point) => point.insight).length
  const peak = data.reduce(
    (best, point) => (point.value > (best?.value ?? -Infinity) ? point : best),
    data[0],
  )

  const slotW = data.length > 0 ? PLOT_W / data.length : PLOT_W
  const barW = Math.min(52, slotW * 0.58)

  function yFor(value: number) {
    return PAD_T + PLOT_H - (value / maxValue) * PLOT_H
  }

  return (
    <div
      data-slot="insight-chart"
      data-active-index={effectiveActive >= 0 ? effectiveActive : undefined}
      className={cn(insightChartVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {data.length} PERIODS{peak ? ` · PEAK ${formatValue(peak.value)}${unit ? ` ${unit.toUpperCase()}` : ""}` : ""}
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
              aria-label={`${title}: ${data.length} bars, peak ${peak ? `${peak.label} at ${formatValue(peak.value)}${unit}` : "none"}, ${insightCount} insight markers`}
              className="h-auto min-w-[30rem] w-full motion-safe:s02-dialog-in"
            >
              {[0.33, 0.66, 1].map((fraction) => {
                const y = PAD_T + PLOT_H * (1 - fraction)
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
                      {formatValue(maxValue * fraction)}
                    </text>
                  </g>
                )
              })}
              <line
                x1={PAD_L}
                y1={PAD_T + PLOT_H}
                x2={WIDTH - PAD_R}
                y2={PAD_T + PLOT_H}
                stroke="var(--border)"
              />

              {data.map((point, index) => {
                const cx = PAD_L + slotW * index + slotW / 2
                const x = cx - barW / 2
                const y = yFor(point.value)
                const isActive = index === effectiveActive
                const dimmed = effectiveActive >= 0 && !isActive
                return (
                  <g key={`${point.label}-${index}`}>
                    <rect
                      x={x}
                      y={y}
                      width={barW}
                      height={PAD_T + PLOT_H - y}
                      rx={3}
                      fill="var(--brand)"
                      fillOpacity={dimmed ? 0.35 : isActive ? 1 : 0.78}
                      tabIndex={0}
                      role="button"
                      aria-label={`${point.label}: ${formatValue(point.value)}${unit}${point.insight ? `. ${point.insight}` : ""}`}
                      className="cursor-pointer transition-opacity duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:[stroke:var(--ring)] focus-visible:[stroke-width:2px] motion-reduce:transition-none"
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      onBlur={() => setActiveIndex(null)}
                    >
                      <title>{`${point.label} · ${formatValue(point.value)}${unit}`}</title>
                    </rect>
                    <text
                      x={cx}
                      y={y - 8}
                      textAnchor="middle"
                      fill={isActive ? "var(--foreground)" : "var(--muted-foreground)"}
                      fontSize={11}
                      pointerEvents="none"
                      style={{ fontFamily: "var(--font-dotmatrix)" }}
                    >
                      {formatValue(point.value)}
                    </text>
                    {point.insight ? (
                      <path
                        d={`M ${cx} ${y - 26} L ${cx + 6} ${y - 19} L ${cx} ${y - 12} L ${cx - 6} ${y - 19} Z`}
                        fill="var(--rx-amber)"
                        pointerEvents="none"
                      />
                    ) : null}
                    <text
                      x={cx}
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
            {effectiveActive >= 0 && data[effectiveActive] ? (
              <div
                key={effectiveActive}
                className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 motion-safe:s02-dialog-in"
              >
                <p className="text-sm font-normal text-foreground">
                  {data[effectiveActive].label}
                </p>
                <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  {formatValue(data[effectiveActive].value)}
                  {unit ? ` ${unit.toUpperCase()}` : ""}
                </p>
                {data[effectiveActive].insight ? (
                  <p className="w-full text-xs font-normal text-foreground">
                    <span aria-hidden className="mr-1.5 inline-block size-2 rotate-45 bg-rx-amber align-middle" />
                    {data[effectiveActive].insight}
                  </p>
                ) : null}
              </div>
            ) : (
              <p className="text-xs font-normal text-muted-foreground">
                Hover or focus a bar to read its insight.
              </p>
            )}
          </div>

          {insightCount > 0 ? (
            <p className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground tabular-nums">
              <span aria-hidden className="inline-block size-2 rotate-45 bg-rx-amber" />
              {insightCount} INSIGHT MARKER{insightCount === 1 ? "" : "S"}
            </p>
          ) : null}
        </>
      )}
    </div>
  )
}

export { InsightChart }
