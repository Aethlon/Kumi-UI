import type * as React from "react"
import { useState } from "react"
import { ChartScatterIcon as ChartScatter, LightbulbIcon as Lightbulb } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

export const scatterInsightVariants = cva(
  "flex w-full max-w-xl flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-2 text-xs",
        default: "",
        lg: "gap-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type ScatterInsightVariantProps = VariantProps<typeof scatterInsightVariants>

export interface ScatterInsightPoint {
  id: string
  label?: string
  x: number
  y: number
  highlight?: boolean
}

export interface ScatterInsightProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  xLabel?: string
  yLabel?: string
  points?: ScatterInsightPoint[]
  /** Callout body. Derived from the trend when omitted. */
  insight?: string
  insightTitle?: string
  xMax?: number
  yMax?: number
  showTrendLine?: boolean
}

const DEFAULT_POINTS: ScatterInsightPoint[] = [
  { id: "us-east-1", label: "us-east-1", x: 180, y: 0.4 },
  { id: "us-west-2", label: "us-west-2", x: 240, y: 0.6 },
  { id: "eu-central-1", label: "eu-central-1", x: 320, y: 0.9 },
  { id: "ap-south-1", label: "ap-south-1", x: 410, y: 1.3 },
  { id: "sa-east-1", label: "sa-east-1", x: 520, y: 1.8 },
  { id: "af-south-1", label: "af-south-1", x: 640, y: 2.4, highlight: true },
  { id: "me-central-1", label: "me-central-1", x: 760, y: 2.9 },
  { id: "ap-northeast-1", label: "ap-northeast-1", x: 880, y: 3.5, highlight: true },
]

const W = 320
const H = 190
const PAD_L = 34
const PAD_R = 10
const PAD_T = 14
const PAD_B = 18

function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v))
}

function regression(points: ScatterInsightPoint[], xMax: number, yMax: number) {
  if (points.length < 2) return null
  const n = points.length
  const meanX = points.reduce((s, p) => s + p.x, 0) / n
  const meanY = points.reduce((s, p) => s + p.y, 0) / n
  let num = 0
  let den = 0
  for (const p of points) {
    num += (p.x - meanX) * (p.y - meanY)
    den += (p.x - meanX) ** 2
  }
  if (den === 0) return null
  const slope = num / den
  const intercept = meanY - slope * meanX
  return {
    slope,
    x1: 0,
    y1: clamp(intercept, 0, yMax),
    x2: xMax,
    y2: clamp(slope * xMax + intercept, 0, yMax),
  }
}

function ScatterInsight({
  title = "Latency vs errors",
  xLabel = "P95 LATENCY (MS)",
  yLabel = "ERROR RATE (%)",
  points = DEFAULT_POINTS,
  insight,
  insightTitle = "Insight",
  xMax = 1000,
  yMax = 4,
  showTrendLine = true,
  variant,
  size,
  className,
  ...props
}: ScatterInsightProps & ScatterInsightVariantProps) {
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined)
  const safeXMax = xMax > 0 ? xMax : 1
  const safeYMax = yMax > 0 ? yMax : 1
  const plotW = W - PAD_L - PAD_R
  const plotH = H - PAD_T - PAD_B
  const xAt = (v: number) => PAD_L + (clamp(v, 0, safeXMax) / safeXMax) * plotW
  const yAt = (v: number) => PAD_T + plotH - (clamp(v, 0, safeYMax) / safeYMax) * plotH

  const line = showTrendLine ? regression(points, safeXMax, safeYMax) : null
  const selected =
    points.find((p) => p.id === selectedId) ?? points.find((p) => p.highlight) ?? points[0]

  const derivedInsight = !line
    ? "Not enough points to fit a trend yet."
    : line.slope > 0.0001 * safeYMax
      ? `Higher ${xLabel.toLowerCase()} tracks higher ${yLabel.toLowerCase()} across ${points.length} points — watch the highlighted regions first.`
      : line.slope < -0.0001 * safeYMax
        ? `Higher ${xLabel.toLowerCase()} tracks lower ${yLabel.toLowerCase()} across ${points.length} points.`
        : `No clear trend between ${xLabel.toLowerCase()} and ${yLabel.toLowerCase()} across ${points.length} points.`

  const plotLabel = `${title}. Scatter plot of ${points.length} points${
    selected ? `, selected ${selected.label ?? selected.id} at x ${selected.x}, y ${selected.y}` : ""
  }. ${insight ?? derivedInsight}`

  return (
    <div
      data-slot="scatter-insight"
      data-selected={selected?.id}
      className={cn(scatterInsightVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <ChartScatter size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {points.length} POINTS
        </p>
      </div>

      <div className="flex min-w-0 items-baseline justify-between gap-3">
        <p className="font-dotmatrix text-xs text-muted-foreground">{yLabel}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          X MAX {safeXMax} · Y MAX {safeYMax}
        </p>
      </div>

      {points.length === 0 ? (
        <p className="rounded-lg border border-border/35 bg-muted/30 px-3 py-6 text-center text-sm font-normal text-muted-foreground">
          No points to plot yet.
        </p>
      ) : (
        <>
          <svg
            role="img"
            aria-label={plotLabel}
            viewBox={`0 0 ${W} ${H}`}
            className="h-auto w-full"
            data-slot="scatter-insight-svg"
          >
            {[0.25, 0.5, 0.75, 1].map((f) => {
              const y = yAt(safeYMax * f)
              return (
                <line
                  key={f}
                  x1={PAD_L}
                  x2={W - PAD_R}
                  y1={y}
                  y2={y}
                  stroke="var(--border)"
                  strokeWidth={0.6}
                  opacity={0.6}
                />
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
            {line ? (
              <line
                x1={xAt(line.x1)}
                x2={xAt(line.x2)}
                y1={yAt(line.y1)}
                y2={yAt(line.y2)}
                stroke="var(--brand)"
                strokeWidth={1.5}
                strokeDasharray="5 4"
                opacity={0.75}
                style={{ animationDelay: "80ms" }}
                className="motion-safe:animate-[s02-fade-in_180ms_var(--ease-smooth)_both]"
              />
            ) : null}
            {points.map((point, index) => {
              const cx = xAt(point.x)
              const cy = yAt(point.y)
              const isSelected = selected?.id === point.id
              const label = point.label ?? point.id
              return (
                <g
                  key={point.id}
                  data-point={point.id}
                  data-selected={isSelected || undefined}
                  tabIndex={0}
                  role="button"
                  aria-label={`${label}: x ${point.x}, y ${point.y}`}
                  onClick={() => setSelectedId(point.id)}
                  onFocus={() => setSelectedId(point.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault()
                      setSelectedId(point.id)
                    }
                  }}
                  style={{ animationDelay: `${Math.min(index * 20, 120)}ms` }}
                  className="cursor-pointer outline-none motion-safe:animate-[s02-fade-in_150ms_var(--ease-snappy)_both] focus-visible:outline-2 focus-visible:outline-ring"
                >
                  <circle cx={cx} cy={cy} r={11} fill="transparent" />
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 6 : point.highlight ? 5 : 3.5}
                    fill={point.highlight ? "var(--rx-amber)" : "var(--brand)"}
                    stroke="var(--card)"
                    strokeWidth={1.5}
                    className="transition-[r] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                  />
                  {isSelected ? (
                    <text
                      x={cx}
                      y={cy - 11}
                      textAnchor="middle"
                      fontSize={9}
                      className="fill-foreground font-dotmatrix"
                    >
                      {label.length > 14 ? `${label.slice(0, 13)}…` : label}
                    </text>
                  ) : null}
                </g>
              )
            })}
          </svg>
          <p className="text-right font-dotmatrix text-xs text-muted-foreground">{xLabel}</p>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Select a point">
            {points.map((point) => {
              const isSelected = selected?.id === point.id
              const label = point.label ?? point.id
              return (
                <button
                  key={point.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(point.id)}
                  className={cn(
                    "inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-lg border border-border/35 px-2.5 text-xs font-normal transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100",
                    isSelected
                      ? "border-transparent bg-foreground text-background"
                      : "bg-transparent text-muted-foreground hover:bg-accent hover:text-foreground",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "size-2 shrink-0 rounded-full",
                      point.highlight ? "bg-rx-amber" : "bg-brand",
                    )}
                  />
                  <span className="truncate">{label}</span>
                </button>
              )
            })}
          </div>

          <ul className="sr-only">
            {points.map((point) => (
              <li key={point.id}>
                {point.label ?? point.id}: x {point.x}, y {point.y}
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="flex min-w-0 gap-2.5 rounded-lg border border-border/35 bg-muted/30 p-3">
        <Lightbulb size={16} weight="light" aria-hidden className="mt-0.5 shrink-0 text-rx-amber" />
        <div className="flex min-w-0 flex-col gap-1">
          <p className="text-sm font-normal text-foreground">{insightTitle}</p>
          <p className="text-sm font-normal text-muted-foreground">{insight ?? derivedInsight}</p>
          {selected ? (
            <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
              SELECTED {selected.label ?? selected.id} · X {selected.x} · Y {selected.y}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export { ScatterInsight }
