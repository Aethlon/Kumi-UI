import * as React from "react"
import {
  Area,
  Bar,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  LineChart,
  ReferenceDot,
  XAxis,
} from "recharts"

import type { ChartConfig } from "../chart/chart"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "../chart/chart"
import { cn } from "@kumi/utils"

interface TrendPoint {
  label: string
  value: number
}

type TrendChartKind = "line" | "area" | "bar"

const config = {
  value: { label: "Value", color: "var(--chart-1)" },
  comparison: { label: "Comparison", color: "var(--muted-foreground)" },
} satisfies ChartConfig

function defaultFormatValue(value: number) {
  return value.toLocaleString(undefined, { maximumFractionDigits: 1 })
}

function TrendChart({
  data,
  kind = "line",
  comparison,
  height = 200,
  title,
  formatValue = defaultFormatValue,
  className,
}: {
  data: TrendPoint[]
  kind?: TrendChartKind
  comparison?: number[]
  height?: number
  title?: string
  formatValue?: (value: number) => string
  className?: string
}) {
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

  const rows = data.map((point, index) => ({
    label: point.label,
    value: point.value,
    ...(comparison ? { comparison: comparison[index] } : {}),
  }))
  const last = data[data.length - 1]
  const hasComparison = comparison !== undefined

  const axes = (
    <>
      <CartesianGrid vertical={false} />
      <XAxis
        dataKey="label"
        tickLine={false}
        axisLine={false}
        tickMargin={8}
      />
      <ChartTooltip
        cursor={false}
        content={
          <ChartTooltipContent
            formatter={(value) =>
              formatValue(typeof value === "number" ? value : Number(value))
            }
          />
        }
      />
    </>
  )

  const comparisonLine = hasComparison ? (
    <Line
      dataKey="comparison"
      name="comparison"
      type="monotone"
      stroke="var(--color-comparison)"
      strokeWidth={1.5}
      strokeDasharray="4 4"
      dot={false}
      activeDot={{ r: 3 }}
      {...chartAnimation}
    />
  ) : null

  const lastDot =
    last && kind !== "bar" ? (
      <ReferenceDot
        x={last.label}
        y={last.value}
        r={4}
        fill="var(--brand)"
        stroke="var(--background)"
        strokeWidth={2}
      />
    ) : null

  return (
    <div data-slot="trend-chart" className={cn("flex w-full flex-col gap-2", className)}>
      {title ? (
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-sm font-normal text-foreground">{title}</p>
          {last ? (
            <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
              LAST {formatValue(last.value)}
            </p>
          ) : null}
        </div>
      ) : null}
      {data.length === 0 ? (
        <p className="py-6 text-sm font-normal text-muted-foreground">
          No data to chart yet.
        </p>
      ) : (
        <>
          <ul className="sr-only">
            {data.map((point) => (
              <li key={point.label}>
                {point.label}: {formatValue(point.value)}
              </li>
            ))}
          </ul>
          <ChartContainer
          config={config}
          className="aspect-auto w-full"
          style={{ height }}
        >
          {kind === "line" ? (
            <LineChart data={rows} accessibilityLayer>
              {axes}
              <Line
                dataKey="value"
                type="monotone"
                stroke="var(--color-value)"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 3 }}
                {...chartAnimation}
              />
              {comparisonLine}
              {lastDot}
            </LineChart>
          ) : kind === "area" ? (
            <ComposedChart data={rows} accessibilityLayer>
              {axes}
              <Area
                dataKey="value"
                type="monotone"
                stroke="var(--color-value)"
                strokeWidth={2}
                fill="var(--color-value)"
                fillOpacity={0.12}
                dot={false}
                activeDot={{ r: 3 }}
                {...chartAnimation}
              />
              {comparisonLine}
              {lastDot}
            </ComposedChart>
          ) : (
            <ComposedChart data={rows} accessibilityLayer>
              {axes}
              <Bar dataKey="value" radius={4} fill="var(--color-value)" {...chartAnimation}>
                {rows.map((row, index) => (
                  <Cell
                    key={`${row.label}-${index}`}
                    fill={
                      index === rows.length - 1
                        ? "var(--brand)"
                        : "var(--color-value)"
                    }
                  />
                ))}
              </Bar>
              {comparisonLine}
            </ComposedChart>
          )}
          </ChartContainer>
        </>
      )}
    </div>
  )
}

export { TrendChart }
export type { TrendChartKind, TrendPoint }
