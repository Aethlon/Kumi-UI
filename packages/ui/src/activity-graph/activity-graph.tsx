import * as React from "react"
import { ChartLineIcon as ChartLine } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { activityGraphVariants, type ActivityGraphVariantProps } from "./activity-graph.variants"
import type { ActivityGraphPoint, ActivityGraphProps } from "./activity-graph.types"

const W = 560
const H = 180
const PAD = 10

function normalize(data: ActivityGraphProps["data"]): ActivityGraphPoint[] {
  if (data?.length) {
    return data.map((entry, index) =>
      typeof entry === "number" ? { label: `Day ${index + 1}`, value: entry } : entry,
    )
  }
  return Array.from({ length: 14 }, (_, index) => ({
    label: `Day ${index + 1}`,
    value: Math.round(30 + 22 * Math.sin(index / 2.1) + ((index * 37) % 18)),
  }))
}

function ActivityGraph({
  className,
  variant = "default",
  size = "md",
  title = "Activity",
  data,
  unit,
  showArea = true,
  onPointHover,
  onPointSelect,
  children,
  ...props
}: ActivityGraphProps & ActivityGraphVariantProps) {
  const [hovered, setHovered] = React.useState<number | null>(null)
  const [selected, setSelected] = React.useState<number | null>(null)

  const points = React.useMemo(() => normalize(data), [data])
  const values = points.map((point) => point.value)
  const max = values.length ? Math.max(...values) : 0
  const min = values.length ? Math.min(...values) : 0
  const peak = points.reduce((best, point, index) => (point.value > (points[best]?.value ?? -Infinity) ? index : best), 0)
  const avg = values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : 0

  const coords = points.map((point, index) => {
    const range = max - min || 1
    const x = points.length > 1 ? PAD + (index / (points.length - 1)) * (W - PAD * 2) : W / 2
    const y = H - PAD - ((point.value - min) / range) * (H - PAD * 2)
    return { x, y, point }
  })

  const line = coords.map((coord) => `${coord.x.toFixed(1)},${coord.y.toFixed(1)}`).join(" ")
  const area =
    coords.length > 1
      ? `${coords[0].x},${H - PAD} ${line} ${coords[coords.length - 1].x},${H - PAD}`
      : ""

  const activeIndex = hovered ?? selected ?? peak
  const activePoint = points[activeIndex]
  const describe = (point: ActivityGraphPoint) => `${point.label}: ${point.value}${unit ? ` ${unit}` : ""}`

  return (
    <div data-slot="activity-graph" className={cn(activityGraphVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-baseline justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <ChartLine size={16} weight="light" aria-hidden className="shrink-0 text-brand" />
          <span className="truncate">{title}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          AVG {avg}
          {unit ? ` ${unit.toUpperCase()}` : ""} - PEAK {max}
        </p>
      </div>

      <p aria-live="polite" className="truncate font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {activePoint ? describe(activePoint) : "No points to show"}
      </p>

      <div role="group" aria-label={`${title} line graph, ${points.length} points, peak ${max}`} className="relative h-44 w-full sm:h-48">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full motion-safe:s02-dialog-in" aria-hidden>
          {[0.25, 0.5, 0.75].map((ratio) => (
            <line
              key={ratio}
              x1={PAD}
              x2={W - PAD}
              y1={H * ratio}
              y2={H * ratio}
              stroke="var(--border)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {showArea && area ? (
            <polygon points={area} fill="color-mix(in oklab, var(--brand) 14%, transparent)" stroke="none" />
          ) : null}
          {coords.length > 1 ? (
            <polyline
              points={line}
              fill="none"
              stroke="var(--brand)"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          ) : null}
          {coords.map((coord, index) => (
            <circle
              key={index}
              cx={coord.x}
              cy={coord.y}
              r={index === activeIndex ? 4 : 2.5}
              fill={index === activeIndex ? "var(--brand)" : "var(--card)"}
              stroke="var(--brand)"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              className="transition-[r] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            />
          ))}
        </svg>

        {coords.map((coord, index) => (
          <button
            key={index}
            type="button"
            data-slot="activity-graph-point"
            title={describe(coord.point)}
            aria-label={describe(coord.point)}
            aria-pressed={selected === index || undefined}
            style={{ left: `${(coord.x / W) * 100}%`, top: `${(coord.y / H) * 100}%` }}
            onMouseEnter={() => {
              setHovered(index)
              onPointHover?.(coord.point, index)
            }}
            onFocus={() => {
              setHovered(index)
              onPointHover?.(coord.point, index)
            }}
            onBlur={() => setHovered(null)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => {
              setSelected(index)
              onPointSelect?.(coord.point, index)
            }}
            className="absolute size-11 -translate-x-1/2 -translate-y-1/2 rounded-full bg-transparent transition-[background-color,opacity] duration-150 ease-[var(--ease-snappy)] hover:bg-brand/10 hover:opacity-80 focus-visible:bg-brand/10 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:bg-brand/20 motion-reduce:transition-none"
          />
        ))}
      </div>

      <div aria-hidden className="flex items-center justify-between font-dotmatrix text-[0.625rem] text-muted-foreground">
        <span>{points[0]?.label ?? ""}</span>
        <span>
          MIN {min} - MAX {max}
        </span>
        <span>{points[points.length - 1]?.label ?? ""}</span>
      </div>

      {children}
    </div>
  )
}

export { ActivityGraph }
