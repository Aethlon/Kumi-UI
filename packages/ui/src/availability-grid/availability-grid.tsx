import * as React from "react"

import { cn } from "@kumi/utils"

import type {
  AvailabilityGridProps,
  AvailabilitySegmentState,
} from "./availability-grid.types"
import {
  availabilityGridSegmentVariants,
  availabilityGridStripVariants,
  availabilityGridVariants,
  type AvailabilityGridStripVariantProps,
  type AvailabilityGridVariantProps,
} from "./availability-grid.variants"

const SEGMENT_LABEL: Record<AvailabilitySegmentState, string> = {
  ok: "Operational",
  failed: "Failed",
  degraded: "Degraded",
  nodata: "No data",
}

function minutesAgo(index: number, total: number, windowMinutes: number) {
  if (total <= 1) return 0
  return Math.round(((total - 1 - index) * windowMinutes) / total)
}

function AvailabilityGrid({
  label = "Availability",
  uptime,
  scopeLabel = "health checks",
  segments,
  failedCount: failedCountProp,
  windowMinutes = 60,
  formatValue = (value: number) => value.toFixed(2),
  className,
  variant,
  size,
  ...props
}: AvailabilityGridProps & AvailabilityGridVariantProps & AvailabilityGridStripVariantProps) {
  const [mounted, setMounted] = React.useState(false)
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)
  const tooltipId = React.useId()

  React.useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  const safeSegments = segments ?? []
  const isEmpty = safeSegments.length === 0
  const derivedFailedCount = safeSegments.filter(
    (state) => state === "failed" || state === "degraded",
  ).length
  const failedCount = failedCountProp ?? derivedFailedCount
  const formatted = formatValue(uptime)
  const caption = isEmpty
    ? "No checks in this range"
    : failedCount > 0
      ? `${failedCount} failed checks in this range`
      : "No failed checks in this range"
  const summary = isEmpty
    ? `${label} ${formatted}%: no checks in this range`
    : `${label} ${formatted}% over the last ${windowMinutes} minutes, ${failedCount} failed ${
        failedCount === 1 ? "check" : "checks"
      }`

  const activeSegment =
    activeIndex !== null ? safeSegments[activeIndex] : undefined
  const tooltipText =
    activeSegment && activeIndex !== null
      ? `${SEGMENT_LABEL[activeSegment]} · ${minutesAgo(activeIndex, safeSegments.length, windowMinutes)}m ago`
      : null
  const tooltipLeft =
    activeIndex !== null && !isEmpty
      ? `clamp(3.5rem, ${((activeIndex + 0.5) / safeSegments.length) * 100}%, calc(100% - 3.5rem))`
      : undefined

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (isEmpty) return
    const last = safeSegments.length - 1
    let next: number | undefined
    switch (event.key) {
      case "ArrowRight":
        next = activeIndex === null ? 0 : Math.min(last, activeIndex + 1)
        break
      case "ArrowLeft":
        next = activeIndex === null ? last : Math.max(0, activeIndex - 1)
        break
      case "Home":
        next = 0
        break
      case "End":
        next = last
        break
      default:
        return
    }
    event.preventDefault()
    setActiveIndex(next)
  }

  function activate(index: number) {
    setActiveIndex(index)
  }

  return (
    <div
      data-slot="availability-grid"
      className={cn(availabilityGridVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-4">
        <p className="min-w-0 truncate font-normal text-foreground">{label}</p>
        <span className="shrink-0 text-xs font-normal whitespace-nowrap text-muted-foreground">
          {scopeLabel}
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <p className="flex items-baseline gap-1 text-foreground">
          <span className="text-4xl leading-none font-normal tracking-tight tabular-nums">
            {formatted}
          </span>
          <span className="text-base font-normal text-muted-foreground">%</span>
        </p>
        <p className="text-sm font-normal text-muted-foreground">{caption}</p>
      </div>

      {isEmpty ? (
        <div className="flex flex-col gap-1.5">
          <div
            role="img"
            aria-label={summary}
            data-empty-strip
            className={cn(
              availabilityGridStripVariants({ size }),
              "w-full rounded-[2px] bg-foreground/10",
            )}
          />
          <div
            aria-hidden
            className="flex items-center justify-between font-dotmatrix text-xs text-muted-foreground tabular-nums"
          >
            <span>{windowMinutes}m ago</span>
            <span>now</span>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-1.5">
          <div className="relative h-6" aria-hidden={tooltipText ? undefined : true}>
            {tooltipText ? (
              <span
                role="tooltip"
                id={tooltipId}
                className="absolute top-0 -translate-x-1/2 rounded-md bg-foreground px-2 py-1 text-xs font-normal whitespace-nowrap text-background tabular-nums s02-tooltip-in motion-reduce:animate-none"
                style={{ left: tooltipLeft }}
              >
                {tooltipText}
              </span>
            ) : null}
          </div>

          <div
            role="img"
            aria-label={summary}
            aria-describedby={tooltipText ? tooltipId : undefined}
            tabIndex={0}
            data-active-index={activeIndex ?? undefined}
            onKeyDown={handleKeyDown}
            onMouseLeave={() => setActiveIndex(null)}
            onBlur={() => setActiveIndex(null)}
            className={cn(
              availabilityGridStripVariants({ size }),
              "cursor-crosshair rounded-[2px] focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
            )}
          >
            {safeSegments.map((state, index) => (
              <span
                key={index}
                aria-hidden
                data-state={state}
                data-segment-index={index}
                onPointerEnter={() => activate(index)}
                onMouseEnter={() => activate(index)}
                onMouseOver={() => activate(index)}
                className={cn(
                  availabilityGridSegmentVariants({ tone: state }),
                  "hover:brightness-125",
                  mounted ? "opacity-100" : "opacity-0",
                  activeIndex === index && "brightness-150",
                )}
                style={{
                  transitionDelay: mounted
                    ? `${Math.min(index * 5, 300)}ms`
                    : undefined,
                }}
              />
            ))}
          </div>

          <div
            aria-hidden
            className="flex items-center justify-between font-dotmatrix text-xs text-muted-foreground tabular-nums"
          >
            <span>{windowMinutes}m ago</span>
            <span>now</span>
          </div>
        </div>
      )}
    </div>
  )
}

export { AvailabilityGrid }
