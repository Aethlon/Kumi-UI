import * as React from "react"
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  XAxis,
  YAxis,
} from "recharts"

import type { ChartConfig } from "../chart/chart"
import { ChartContainer, ChartTooltip } from "../chart/chart"
import { cn } from "@kumi/utils"

interface TokenForecastHistoryPoint {
  label: string
  value: number
}

interface TokenForecastPoint {
  label: string
  low: number
  mid: number
  high: number
}

interface ForecastDatum {
  label: string
  history?: number
  forecast?: number
  bandLow?: number | null
  bandRange?: number | null
  low?: number
  high?: number
}

const config = {
  history: { label: "Usage", color: "var(--brand)" },
  forecast: { label: "Forecast", color: "var(--brand)" },
  bandRange: { label: "Range", color: "var(--brand)" },
} satisfies ChartConfig

function formatCompact(value: number) {
  if (value >= 1_000_000)
    return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 1000)
    return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return String(Math.round(value))
}

function ForecastTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: { payload?: ForecastDatum }[]
  label?: string
}) {
  const datum = payload?.[0]?.payload
  if (!active || !datum) return null

  return (
    <div className="grid min-w-36 gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-[var(--shadow-modal)] s02-pop-in">
      {label ? (
        <p className="font-normal text-foreground">{label}</p>
      ) : null}
      <div className="grid gap-1">
        {datum.history !== undefined ? (
          <p className="flex items-baseline justify-between gap-3">
            <span className="text-muted-foreground">Usage</span>
            <span className="font-dotmatrix text-foreground tabular-nums">
              {formatCompact(datum.history)}
            </span>
          </p>
        ) : null}
        {datum.forecast !== undefined ? (
          <p className="flex items-baseline justify-between gap-3">
            <span className="text-muted-foreground">Forecast</span>
            <span className="font-dotmatrix text-foreground tabular-nums">
              {formatCompact(datum.forecast)}
            </span>
          </p>
        ) : null}
        {datum.low !== undefined && datum.high !== undefined ? (
          <p className="flex items-baseline justify-between gap-3">
            <span className="text-muted-foreground">Range</span>
            <span className="font-dotmatrix text-foreground tabular-nums">
              {formatCompact(datum.low)} – {formatCompact(datum.high)}
            </span>
          </p>
        ) : null}
      </div>
    </div>
  )
}

/*
 * TokenForecast — usage history with a forecast fan. History runs solid
 * in brand; past the "today" marker the mid forecast continues dashed
 * inside a low–high band. The fan is two stacked areas (low baseline +
 * high−low range) so the band sits between the low and high lines.
 */
function TokenForecast({
  history,
  forecast,
  title = "Token forecast",
  className,
}: {
  history: TokenForecastHistoryPoint[]
  forecast: TokenForecastPoint[]
  title?: string
  className?: string
}) {
  const lastIndex = history.length - 1
  const boundary = history[lastIndex]
  const todayLabel = boundary?.label

  const data: ForecastDatum[] = [
    ...history.map((point, index) =>
      index === lastIndex
        ? {
            label: point.label,
            history: point.value,
            forecast: point.value,
            bandLow: point.value,
            bandRange: 0,
            low: point.value,
            high: point.value,
          }
        : { label: point.label, history: point.value },
    ),
    ...forecast.map((point) => ({
      label: point.label,
      forecast: point.mid,
      bandLow: point.low,
      bandRange: Math.max(0, point.high - point.low),
      low: point.low,
      high: point.high,
    })),
  ]

  const pace =
    history.length > 0
      ? history.reduce((sum, point) => sum + Math.max(0, point.value), 0) /
        history.length
      : 0

  const isEmpty = history.length === 0 && forecast.length === 0

  /* Charts animate once on mount (§4): a short eased draw, off entirely
     under prefers-reduced-motion (final values render immediately). */
  const [reduceMotion, setReduceMotion] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onChange = (event: MediaQueryListEvent) => setReduceMotion(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])
  const chartAnimation = {
    isAnimationActive: !reduceMotion,
    animationDuration: 300,
    animationEasing: "ease-out" as const,
  }

  return (
    <div
      data-slot="token-forecast"
      className={cn(
        "flex w-full max-w-xl flex-col gap-2 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p
          key={Math.round(pace)}
          className="font-dotmatrix text-xs text-muted-foreground tabular-nums motion-safe:animate-[s02-pop-in_200ms_var(--ease-smooth)] motion-reduce:animate-none"
        >
          AT THIS PACE: {formatCompact(pace)}/WEEK
        </p>
      </div>

      {isEmpty ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">
          No usage to forecast yet.
        </p>
      ) : (
        <ChartContainer config={config} className="h-48 w-full">
          <AreaChart data={data} accessibilityLayer margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              interval="preserveStartEnd"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              width={38}
              tickFormatter={(value: number) => formatCompact(value)}
            />
            <ChartTooltip content={<ForecastTooltip />} />
            {todayLabel ? (
              <ReferenceLine
                x={todayLabel}
                stroke="var(--muted-foreground)"
                strokeDasharray="3 4"
                strokeOpacity={0.6}
                label={{
                  value: "TODAY",
                  position: "insideTopRight",
                  fill: "var(--muted-foreground)",
                  fontSize: 9,
                  fontFamily: "var(--font-dotmatrix)",
                }}
              />
            ) : null}
            <Area
              type="monotone"
              dataKey="bandLow"
              stackId="fan"
              stroke="none"
              fill="transparent"
              legendType="none"
              dot={false}
              activeDot={false}
              {...chartAnimation}
              animationBegin={0}
            />
            <Area
              type="monotone"
              dataKey="bandRange"
              stackId="fan"
              stroke="none"
              fill="var(--brand)"
              fillOpacity={0.16}
              legendType="none"
              dot={false}
              activeDot={false}
              {...chartAnimation}
              animationBegin={60}
            />
            <Area
              type="monotone"
              dataKey="history"
              stroke="var(--brand)"
              strokeWidth={2}
              fill="var(--brand)"
              fillOpacity={0.08}
              dot={false}
              {...chartAnimation}
              animationBegin={120}
            />
            <Area
              type="monotone"
              dataKey="forecast"
              stroke="var(--brand)"
              strokeWidth={2}
              strokeDasharray="6 5"
              fill="transparent"
              fillOpacity={0}
              dot={false}
              activeDot={{ r: 3, strokeWidth: 0 }}
              {...chartAnimation}
              animationBegin={180}
            />
          </AreaChart>
        </ChartContainer>
      )}

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-normal text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="h-0.5 w-5 rounded-full bg-brand" />
          Usage
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden
            className="w-5 border-t-2 border-dashed border-brand"
          />
          Forecast
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            aria-hidden
            className="h-2.5 w-5 rounded-[3px] bg-brand/20"
          />
          Range
        </span>
        {forecast.length > 0 ? (
          <span className="ml-auto font-dotmatrix text-[0.65rem] tabular-nums">
            NEXT {formatCompact(forecast[0]?.mid ?? 0)}
          </span>
        ) : null}
      </div>
    </div>
  )
}

export { TokenForecast }
export type { TokenForecastHistoryPoint, TokenForecastPoint }
