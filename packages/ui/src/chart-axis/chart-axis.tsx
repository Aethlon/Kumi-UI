import { cn } from "@kumi/utils"

import { chartAxisVariants, type ChartAxisVariantProps } from "./chart-axis.variants"
import type { ChartAxisProps, ChartAxisTick } from "./chart-axis.types"

const clamp = (value: number) => Math.min(100, Math.max(0, value))

function resolveTicks({ ticks, min = 0, max = 100, tickCount = 5, formatValue }: ChartAxisProps): ChartAxisTick[] {
  if (ticks && ticks.length > 0) return ticks.map((tick) => ({ ...tick, position: clamp(tick.position) }))
  const count = Math.max(2, Math.round(tickCount))
  const format = formatValue ?? ((value: number) => String(Math.round(value)))
  return Array.from({ length: count }, (_, index) => {
    const ratio = index / (count - 1)
    return { position: ratio * 100, label: format(min + (max - min) * ratio) }
  })
}

function ChartAxis({
  orientation = "x",
  ticks,
  min,
  max,
  tickCount,
  formatValue,
  label,
  className,
  variant,
  size,
  children,
  ...props
}: ChartAxisProps & ChartAxisVariantProps) {
  const resolvedTicks = resolveTicks({ ticks, min, max, tickCount, formatValue })
  const accessibleName = label ?? (orientation === "x" ? "Horizontal chart axis" : "Vertical chart axis")

  if (orientation === "y") {
    const top = 8
    const bottom = 232
    return (
      <svg
        data-slot="chart-axis"
        data-orientation="y"
        viewBox="0 0 72 240"
        role="img"
        aria-label={accessibleName}
        className={cn(chartAxisVariants({ variant, size }), "h-60 w-auto max-w-full", className)}
        {...props}
      >
        <title>{accessibleName}</title>
        <line x1="64" y1={top} x2="64" y2={bottom} stroke="var(--border)" strokeWidth="1" />
        {resolvedTicks.map((tick, index) => {
          const y = bottom - (clamp(tick.position) / 100) * (bottom - top)
          return (
            <g
              key={`${tick.label}-${index}`}
              data-axis-tick=""
              style={{ animationDelay: `${Math.min(index * 30, 240)}ms` }}
              className="[animation:s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:[animation:none]"
            >
              <line x1="59" y1={y} x2="64" y2={y} stroke="var(--border)" strokeWidth="1" />
              <text x="55" y={y} textAnchor="end" dominantBaseline="central" fontSize="10" className="fill-muted-foreground">
                {tick.label}
              </text>
            </g>
          )
        })}
        {children}
      </svg>
    )
  }

  const left = 8
  const right = 392
  return (
    <svg
      data-slot="chart-axis"
      data-orientation="x"
      viewBox="0 0 400 36"
      role="img"
      aria-label={accessibleName}
      className={cn(chartAxisVariants({ variant, size }), className)}
      {...props}
    >
      <title>{accessibleName}</title>
      <line x1={left} y1="8" x2={right} y2="8" stroke="var(--border)" strokeWidth="1" />
      {resolvedTicks.map((tick, index) => {
        const position = clamp(tick.position)
        const x = left + (position / 100) * (right - left)
        const anchor = position <= 4 ? "start" : position >= 96 ? "end" : "middle"
        return (
          <g
            key={`${tick.label}-${index}`}
            data-axis-tick=""
            style={{ animationDelay: `${Math.min(index * 30, 240)}ms` }}
            className="[animation:s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:[animation:none]"
          >
            <line x1={x} y1="8" x2={x} y2="13" stroke="var(--border)" strokeWidth="1" />
            <text x={x} y="27" textAnchor={anchor} fontSize="10" className="fill-muted-foreground">
              {tick.label}
            </text>
          </g>
        )
      })}
      {children}
    </svg>
  )
}

export { ChartAxis }
