import * as React from "react"
import { SparkleIcon as Sparkle } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { smartChartVariants, type SmartChartVariantProps } from "./smart-chart.variants"
import type { SmartChartDatum, SmartChartProps } from "./smart-chart.types"

const WIDTH = 320
const HEIGHT = 168
const BASELINE = 142
const TOP = 12
const PLOT_HEIGHT = BASELINE - TOP

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

function SmartChart({
  title,
  description,
  data,
  unit = "",
  insight,
  confidence,
  defaultActiveIndex,
  onBarSelect,
  variant,
  className,
  children,
  ...props
}: SmartChartProps & SmartChartVariantProps) {
  const maxValue = data.reduce((max, datum) => Math.max(max, datum.value), 0)
  const maxIndex = data.reduce(
    (best, datum, index) => (datum.value > (data[best]?.value ?? -Infinity) ? index : best),
    0,
  )
  const [activeIndex, setActiveIndex] = React.useState(() =>
    Math.min(
      Math.max(defaultActiveIndex ?? maxIndex, 0),
      Math.max(data.length - 1, 0),
    ),
  )
  const [mounted, setMounted] = React.useState(false)
  const [settled, setSettled] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  React.useEffect(() => {
    if (!mounted) return undefined
    const timer = window.setTimeout(() => setSettled(true), 400)
    return () => window.clearTimeout(timer)
  }, [mounted])

  const active: SmartChartDatum | undefined =
    data[Math.min(activeIndex, Math.max(data.length - 1, 0))]
  const pct = confidence === undefined ? undefined : Math.round(clamp01(confidence) * 100)
  const slot = data.length > 0 ? WIDTH / data.length : WIDTH
  const barWidth = Math.min(30, slot * 0.58)

  function select(index: number) {
    setActiveIndex(index)
    const datum = data[index]
    if (datum) onBarSelect?.(datum, index)
  }

  return (
    <div
      data-slot="smart-chart"
      data-mounted={mounted || undefined}
      className={cn(smartChartVariants({ variant }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-baseline justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          {description ? (
            <p className="truncate text-xs font-normal text-muted-foreground">{description}</p>
          ) : null}
        </div>
        {active ? (
          <p
            aria-live="polite"
            className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums"
          >
            <span
              key={`${active.label}-${active.value}`}
              className="animate-[s02-fade-in_180ms_var(--ease-snappy)] motion-reduce:animate-none"
            >
              {active.label} · {active.value.toLocaleString("en-US")}
              {unit}
            </span>
          </p>
        ) : null}
      </div>

      {data.length === 0 ? (
        <p className="py-6 text-sm font-normal text-muted-foreground">No data to chart yet.</p>
      ) : (
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={`${title}: ${data.map((d) => `${d.label} ${d.value}${unit}`).join(", ")}`}
          className="w-full min-w-0"
          preserveAspectRatio="xMidYMid meet"
        >
          {[0.33, 0.66, 1].map((fraction) => {
            const y = BASELINE - PLOT_HEIGHT * fraction
            return (
              <line
                key={fraction}
                x1={0}
                x2={WIDTH}
                y1={y}
                y2={y}
                stroke="var(--border)"
                strokeOpacity={0.55}
                strokeDasharray={fraction === 1 ? undefined : "3 4"}
              />
            )
          })}
          <line x1={0} x2={WIDTH} y1={BASELINE} y2={BASELINE} stroke="var(--border)" />
          {data.map((datum, index) => {
            const height = maxValue > 0 ? (datum.value / maxValue) * PLOT_HEIGHT : 0
            const x = slot * index + (slot - barWidth) / 2
            const y = BASELINE - height
            const selected = index === activeIndex
            const isMax = datum.value === maxValue && maxValue > 0
            return (
              <g
                key={`${datum.label}-${index}`}
                role="button"
                tabIndex={0}
                aria-label={`${datum.label}: ${datum.value.toLocaleString("en-US")}${unit}`}
                aria-pressed={selected}
                data-slot="smart-chart-bar"
                data-selected={selected || undefined}
                className="cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-ring"
                onClick={() => select(index)}
                onFocus={() => setActiveIndex(index)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault()
                    select(index)
                  }
                }}
              >
                <rect
                  x={slot * index}
                  y={TOP - 4}
                  width={slot}
                  height={BASELINE - TOP + 8}
                  fill="transparent"
                />
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={Math.max(height, 2)}
                  rx={3}
                  fill={selected ? "var(--brand)" : isMax ? "var(--rx-sky)" : "var(--muted-foreground)"}
                  fillOpacity={selected || isMax ? 1 : 0.4}
                  style={{
                    transform: mounted ? "scaleY(1)" : "scaleY(0)",
                    transformBox: "fill-box",
                    transformOrigin: "bottom",
                    transitionDelay: settled ? "0ms" : `${Math.min(index * 30, 210)}ms`,
                  }}
                  className="origin-bottom transition-[fill-opacity,transform] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none motion-reduce:[transform:none]"
                />
                <text
                  x={slot * index + slot / 2}
                  y={HEIGHT - 6}
                  textAnchor="middle"
                  fontSize={10}
                  fill="var(--muted-foreground)"
                >
                  {datum.label}
                </text>
                <title>{`${datum.label}: ${datum.value.toLocaleString("en-US")}${unit}`}</title>
              </g>
            )
          })}
        </svg>
      )}

      {insight ? (
        <div className="flex min-w-0 items-start gap-2.5 rounded-lg border border-border/35 bg-muted/40 p-3">
          <Sparkle
            size={16}
            weight="light"
            aria-hidden
            className="mt-0.5 shrink-0 text-rx-sky"
          />
          <p className="min-w-0 flex-1 text-sm leading-relaxed font-normal text-muted-foreground">
            {insight}
          </p>
          {pct !== undefined ? (
            <span className="shrink-0 font-dotmatrix text-xs text-foreground tabular-nums">
              {pct}%
            </span>
          ) : null}
        </div>
      ) : null}
      {children}
    </div>
  )
}

export { SmartChart }
