import * as React from "react"
import { CalendarCheckIcon as CalendarCheck } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { availabilityStripVariants, type AvailabilityStripVariantProps } from "./availability-strip.variants"
import type { AvailabilityStripDay, AvailabilityStripProps, AvailabilityStripStatus } from "./availability-strip.types"

const DAY_MS = 86_400_000

const LABEL: Record<AvailabilityStripStatus, string> = {
  available: "Available",
  degraded: "Degraded",
  unavailable: "Unavailable",
  unknown: "No data",
}

const CLASS: Record<AvailabilityStripStatus, string> = {
  available: "bg-rx-emerald",
  degraded: "bg-rx-amber",
  unavailable: "bg-rx-rose",
  unknown: "bg-muted",
}

const LEGEND: AvailabilityStripStatus[] = ["available", "degraded", "unavailable", "unknown"]

function resolveStatus(day: AvailabilityStripDay, threshold: number): AvailabilityStripStatus {
  if (day.status) return day.status
  if (typeof day.availability !== "number") return "unknown"
  if (day.availability >= threshold) return "available"
  if (day.availability >= 99) return "degraded"
  return "unavailable"
}

function sampleDays(count: number, end: Date): AvailabilityStripDay[] {
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(end.getTime() - (count - 1 - index) * DAY_MS)
    if (index === count - 14) return { date, availability: 94.8, label: "Outage window" }
    if (index === count - 13) return { date, availability: 99.4 }
    if (index === 40) return { date }
    return { date, availability: 99.9 + ((index * 29) % 11) / 100 }
  })
}

function formatDate(value: string | Date | undefined, fallback: Date) {
  const date = value ? new Date(value) : fallback
  if (Number.isNaN(date.getTime())) return String(value ?? "")
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(date)
}

function AvailabilityStrip({
  className,
  variant = "default",
  size = "md",
  title = "Availability",
  days,
  endDate,
  availableThreshold = 99.9,
  showLegend = true,
  onDayHover,
  onDaySelect,
  children,
  ...props
}: AvailabilityStripProps & AvailabilityStripVariantProps) {
  const [hovered, setHovered] = React.useState<number | null>(null)
  const [selected, setSelected] = React.useState<number | null>(null)

  const cells = React.useMemo<AvailabilityStripDay[]>(() => {
    if (days?.length) return days
    const end = endDate ? new Date(endDate) : new Date()
    end.setHours(0, 0, 0, 0)
    return sampleDays(90, end)
  }, [days, endDate])

  const values = cells.flatMap((day) => (typeof day.availability === "number" ? [day.availability] : []))
  const average = values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null
  const lowest = values.length ? Math.min(...values) : null
  const summary = average !== null ? `${average.toFixed(2)}% AVG` : "NO DATA"
  const activeIndex = hovered ?? selected ?? cells.length - 1
  const activeDay = cells[activeIndex]
  const cellHeight = size === "sm" ? "h-6" : size === "lg" ? "h-10" : "h-8"

  const describe = (day: AvailabilityStripDay, index: number) => {
    const fallback = new Date(Date.now() - (cells.length - 1 - index) * DAY_MS)
    const dated = day.date ? day : { ...day, date: fallback }
    const parts = [formatDate(dated.date, fallback), LABEL[resolveStatus(day, availableThreshold)]]
    if (typeof day.availability === "number") parts.push(`${day.availability.toFixed(2)}% available`)
    if (day.label) parts.push(day.label)
    return parts.join(": ")
  }

  return (
    <div data-slot="availability-strip" className={cn(availabilityStripVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-baseline justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <CalendarCheck size={16} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
          <span className="truncate">{title}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {summary}
          {lowest !== null ? ` - LOW ${lowest.toFixed(2)}%` : ""} / {cells.length} DAYS
        </p>
      </div>

      <div role="group" aria-label={`${title}: ${summary} over ${cells.length} days`} className="flex gap-[3px]">
        {cells.map((day, index) => {
          const status = resolveStatus(day, availableThreshold)
          return (
            <button
              key={index}
              type="button"
              data-slot="availability-strip-cell"
              data-status={status}
              title={describe(day, index)}
              aria-label={describe(day, index)}
              aria-pressed={selected === index || undefined}
              onMouseEnter={() => {
                setHovered(index)
                onDayHover?.(day, index)
              }}
              onFocus={() => {
                setHovered(index)
                onDayHover?.(day, index)
              }}
              onBlur={() => setHovered(null)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => {
                setSelected(index)
                onDaySelect?.(day, index)
              }}
              className={cn(
                "min-h-11 min-w-0 flex-1 rounded-sm transition-[opacity,transform] duration-150 ease-[var(--ease-snappy)] hover:-translate-y-0.5 hover:opacity-80 focus-visible:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.95] motion-reduce:transform-none",
                CLASS[status],
                cellHeight,
                selected === index && "ring-2 ring-ring/70 ring-offset-1 ring-offset-card",
              )}
            />
          )
        })}
      </div>

      <p aria-live="polite" className="truncate font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {activeDay ? describe(activeDay, activeIndex) : "No days to show"}
      </p>

      {showLegend ? (
        <div aria-hidden className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          {LEGEND.map((status) => (
            <span key={status} className="flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
              <span className={cn("size-2.5 rounded-sm", CLASS[status])} />
              {LABEL[status]}
            </span>
          ))}
          <span className="font-dotmatrix text-[0.625rem] text-muted-foreground">
            AVAILABLE AT {availableThreshold.toFixed(1)}%+
          </span>
        </div>
      ) : null}

      {children}
    </div>
  )
}

export { AvailabilityStrip }
