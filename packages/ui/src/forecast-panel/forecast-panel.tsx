import type { HTMLAttributes } from "react"
import { ChartLineIcon as ChartLine } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"

export const forecastPanelVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: { default: "", plain: "border-transparent bg-transparent p-0 shadow-none" },
      size: { sm: "gap-2 text-xs", default: "", lg: "gap-4" },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type ForecastPanelVariantProps = VariantProps<typeof forecastPanelVariants>

export interface ForecastPoint {
  id?: string
  label: string
  value: number
  low: number
  high: number
  confidence?: number
}

export interface ForecastPanelProps extends HTMLAttributes<HTMLDivElement> {
  title?: string
  unit?: string
  points?: ForecastPoint[]
}

function formatValue(value: number, unit?: string) {
  const rounded = Math.round(value * 10) / 10
  return `${rounded}${unit ?? ""}`
}

function ForecastPanel({
  title = "Forecast",
  unit,
  points = [],
  variant,
  size,
  className,
  ...props
}: ForecastPanelProps & ForecastPanelVariantProps) {
  const values = points.flatMap((point) => [point.low, point.value, point.high])
  const min = values.length ? Math.min(...values) : 0
  const max = values.length ? Math.max(...values) : 1
  const span = max - min || 1
  const pct = (value: number) => ((value - min) / span) * 100

  return (
    <div
      data-slot="forecast-panel"
      className={cn(forecastPanelVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 font-semibold text-foreground">
          <ChartLine size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <span className="shrink-0 font-dotmatrix text-xs tabular-nums text-muted-foreground">
          {points.length} intervals
        </span>
      </div>

      {points.length === 0 ? (
        <p className="font-normal text-muted-foreground">No forecast intervals yet.</p>
      ) : (
        <ul className="s02-list-in grid gap-3">
          {points.map((point, pointIndex) => {
            const low = Math.min(point.low, point.high)
            const high = Math.max(point.low, point.high)
            return (
              <li key={point.id ?? point.label} data-slot="forecast-point" className="grid gap-1.5">
                <div className="flex min-w-0 items-baseline justify-between gap-2">
                  <span className="min-w-0 truncate font-normal text-foreground">{point.label}</span>
                  <span className="flex shrink-0 items-center gap-1.5">
                    {point.confidence !== undefined ? (
                      <Badge variant="outline" className="font-dotmatrix tabular-nums">
                        {Math.round(Math.min(100, Math.max(0, point.confidence)))}%
                      </Badge>
                    ) : null}
                    <span className="font-dotmatrix text-sm tabular-nums text-foreground">
                      {formatValue(point.value, unit)}
                    </span>
                  </span>
                </div>
                <span
                  aria-hidden
                  className="relative block h-2 w-full overflow-hidden rounded-full bg-muted motion-reduce:transition-none"
                >
                  <span
                    className="absolute inset-y-0 rounded-full bg-brand/30 transition-[width,left] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
                    style={{
                      left: `${pct(low)}%`,
                      width: `${Math.max(0, pct(high) - pct(low))}%`,
                      transitionDelay: `${Math.min(pointIndex * 60, 240)}ms`,
                    }}
                  />
                  <span
                    className="absolute inset-y-0 w-0.5 -translate-x-1/2 rounded-full bg-brand transition-[left] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
                    style={{ left: `${pct(point.value)}%`, transitionDelay: `${Math.min(pointIndex * 60, 240)}ms` }}
                  />
                </span>
                <p className="font-dotmatrix text-xs tabular-nums text-muted-foreground">
                  {formatValue(low, unit)} to {formatValue(high, unit)}
                </p>
              </li>
            )
          })}
        </ul>
      )}

      <p className="border-t border-border/35 pt-3 font-dotmatrix text-xs tabular-nums text-muted-foreground">
        Range {formatValue(min, unit)} to {formatValue(max, unit)}
      </p>
    </div>
  )
}

export { ForecastPanel }
