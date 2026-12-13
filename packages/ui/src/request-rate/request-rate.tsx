import * as React from "react"

import { ArrowDownIcon, ArrowUpIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { requestRateVariants, type RequestRateVariantProps } from "./request-rate.variants"
import type { RequestRateProps } from "./request-rate.types"

const VALUE_FORMATTER = new Intl.NumberFormat("en-US")

function defaultFormatValue(n: number) {
  return VALUE_FORMATTER.format(n)
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function relativeLabel(index: number, total: number, windowMinutes: number) {
  if (total <= 1 || index >= total - 1) return "now"
  const minutesAgo = windowMinutes - Math.round((index / (total - 1)) * windowMinutes)
  return `${minutesAgo}m ago`
}

function RequestRate({
  label = "Requests",
  value,
  unit,
  delta,
  points,
  windowMinutes = 60,
  rangeLabel = "last hour",
  formatValue,
  className,
  variant,
  size,
  ...props
}: RequestRateProps & RequestRateVariantProps) {
  const [mounted, setMounted] = React.useState(false)
  const [hoverIndex, setHoverIndex] = React.useState<number | null>(null)

  React.useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  const format = formatValue ?? defaultFormatValue
  const safeWindowMinutes = Math.max(0, windowMinutes)
  const safePoints = points ?? []
  const maxPoint = safePoints.reduce((max, point) => Math.max(max, Math.max(0, point)), 0)
  const hoveredIndex =
    hoverIndex === null || safePoints.length === 0
      ? null
      : clamp(hoverIndex, 0, safePoints.length - 1)
  const hoveredPoint = hoveredIndex === null ? null : safePoints[hoveredIndex]
  const hoveredRelative =
    hoveredIndex === null ? null : relativeLabel(hoveredIndex, safePoints.length, safeWindowMinutes)

  const summary = [
    `${label}: ${format(value)}${unit ? ` ${unit}` : ""}`,
    delta ? delta.text : null,
    `${safePoints.length} ${safePoints.length === 1 ? "period" : "periods"}${
      rangeLabel ? ` over ${rangeLabel}` : ""
    }`,
  ]
    .filter(Boolean)
    .join(". ")

  function updateHover(clientX: number, element: HTMLDivElement) {
    if (safePoints.length === 0) return
    const rect = element.getBoundingClientRect()
    if (rect.width <= 0) return
    const ratio = (clientX - rect.left) / rect.width
    setHoverIndex(clamp(Math.floor(ratio * safePoints.length), 0, safePoints.length - 1))
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    updateHover(event.clientX, event.currentTarget)
  }

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    updateHover(event.clientX, event.currentTarget)
  }

  function clearHover() {
    setHoverIndex(null)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (safePoints.length === 0) return
    if (event.key === "ArrowRight") {
      event.preventDefault()
      setHoverIndex((prev) => (prev === null ? 0 : clamp(prev + 1, 0, safePoints.length - 1)))
    } else if (event.key === "ArrowLeft") {
      event.preventDefault()
      setHoverIndex((prev) =>
        prev === null ? safePoints.length - 1 : clamp(prev - 1, 0, safePoints.length - 1),
      )
    } else if (event.key === "Escape") {
      setHoverIndex(null)
    }
  }

  const crosshairLeft =
    hoveredIndex === null || safePoints.length === 0
      ? null
      : ((hoveredIndex + 0.5) / safePoints.length) * 100

  return (
    <div
      data-slot="request-rate"
      className={cn(requestRateVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{label}</p>
        {rangeLabel ? (
          <p className="shrink-0 text-sm font-normal text-muted-foreground">{rangeLabel}</p>
        ) : null}
      </div>

      <div>
        <p className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-3xl font-normal tracking-tight text-foreground tabular-nums">
            {format(value)}
          </span>
          {unit ? (
            <span className="text-sm font-normal text-muted-foreground">{unit}</span>
          ) : null}
        </p>
        {delta ? (
          <p className="mt-1.5 flex items-center gap-1 text-sm font-normal text-muted-foreground">
            {delta.direction === "down" ? (
              <ArrowDownIcon size={14} weight="light" aria-hidden />
            ) : delta.direction === "up" ? (
              <ArrowUpIcon size={14} weight="light" aria-hidden />
            ) : null}
            <span>{delta.text}</span>
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-2">
        <div className="relative mt-8">
          <div
            tabIndex={0}
            role="img"
            aria-label={summary}
            data-chart
            onPointerMove={handlePointerMove}
            onMouseMove={handleMouseMove}
            onPointerLeave={clearHover}
            onMouseLeave={clearHover}
            onKeyDown={handleKeyDown}
            onBlur={clearHover}
            className={cn(
              "relative flex items-end gap-[2px] rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              size === "sm" ? "h-20" : "h-24",
            )}
          >
            {safePoints.map((point, index) => {
              const clampedPoint = Math.max(0, point)
              const heightPct =
                maxPoint > 0
                  ? Math.max((clampedPoint / maxPoint) * 100, clampedPoint > 0 ? 4 : 0)
                  : 0
              const isHovered = index === hoveredIndex
              return (
                <span
                  key={index}
                  data-bar
                  data-hovered={isHovered || undefined}
                  aria-hidden
                  className="min-w-0 flex-1 origin-bottom transition-transform duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
                  style={{
                    height: `${heightPct}%`,
                    transform: mounted ? "scaleY(1)" : "scaleY(0)",
                    transitionDelay: `${Math.min(index * 7, 400)}ms`,
                  }}
                >
                  <span
                    className={cn(
                      "block h-full w-full rounded-t-[2px] transition-[background-color] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                      isHovered ? "bg-foreground/60" : "bg-foreground/30",
                    )}
                  />
                </span>
              )
            })}

            {hoveredIndex !== null && crosshairLeft !== null ? (
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 w-px bg-foreground/40"
                style={{ left: `${crosshairLeft}%` }}
              />
            ) : null}

            {hoveredIndex !== null && hoveredPoint !== undefined && hoveredPoint !== null ? (
              <span
                aria-hidden
                className="pointer-events-none absolute -top-2 z-10 flex -translate-x-1/2 -translate-y-full flex-col items-center rounded-md bg-foreground px-2 py-1 text-center font-dotmatrix text-xs leading-tight whitespace-nowrap text-background shadow-[var(--shadow-surface)]"
                style={{
                  left: `clamp(60px, ${crosshairLeft ?? 0}%, calc(100% - 60px))`,
                }}
              >
                <span>{format(hoveredPoint)} requests</span>
                <span className="text-background/70">{hoveredRelative}</span>
              </span>
            ) : null}
          </div>
        </div>

        <div className="flex items-baseline justify-between font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          <span>{safeWindowMinutes}m ago</span>
          <span>now</span>
        </div>
      </div>

      <span aria-live="polite" className="sr-only">
        {hoveredPoint !== undefined && hoveredPoint !== null && hoveredRelative
          ? `${format(hoveredPoint)} requests, ${hoveredRelative}`
          : ""}
      </span>
    </div>
  )
}

export { RequestRate }
