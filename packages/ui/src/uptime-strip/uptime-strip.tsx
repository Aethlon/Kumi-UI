import * as React from "react"
import { ActivityIcon as Pulse } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { uptimeStripVariants, type UptimeStripVariantProps } from "./uptime-strip.variants"
import type { UptimeStripDay, UptimeStripProps, UptimeStripStatus } from "./uptime-strip.types"

const DAY_MS = 86_400_000

const STATUS_LABEL: Record<UptimeStripStatus, string> = {
  up: "Up",
  degraded: "Degraded",
  down: "Down",
  maintenance: "Maintenance",
  unknown: "No data",
}

const STATUS_CLASS: Record<UptimeStripStatus, string> = {
  up: "bg-rx-emerald",
  degraded: "bg-rx-amber",
  down: "bg-rx-rose",
  maintenance: "bg-rx-sky",
  unknown: "bg-muted",
}

const LEGEND: UptimeStripStatus[] = ["up", "degraded", "down", "maintenance", "unknown"]

function sampleDays(count: number, end: Date): UptimeStripDay[] {
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(end.getTime() - (count - 1 - index) * DAY_MS)
    let status: UptimeStripStatus = "up"
    let uptime: number | undefined = 99.9 + ((index * 37) % 10) / 100
    if (index === count - 18) {
      status = "down"
      uptime = 82.4
    } else if (index === count - 17) {
      status = "degraded"
      uptime = 97.2
    } else if (index === 24) {
      status = "maintenance"
      uptime = 100
    } else if (index === 61) {
      status = "unknown"
      uptime = undefined
    }
    return { date, status, uptime }
  })
}

function formatDate(value: string | Date | undefined, fallback: Date) {
  const date = value ? new Date(value) : fallback
  if (Number.isNaN(date.getTime())) return String(value ?? "")
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(date)
}

function UptimeStrip({
  className,
  variant = "default",
  size = "md",
  title = "Uptime",
  service,
  days,
  endDate,
  showLegend = true,
  onDayHover,
  onDaySelect,
  children,
  ...props
}: UptimeStripProps & UptimeStripVariantProps) {
  const [hovered, setHovered] = React.useState<number | null>(null)
  const [selected, setSelected] = React.useState<number | null>(null)

  const cells = React.useMemo<UptimeStripDay[]>(() => {
    if (days?.length) return days
    const end = endDate ? new Date(endDate) : new Date()
    end.setHours(0, 0, 0, 0)
    return sampleDays(90, end)
  }, [days, endDate])

  const end = React.useMemo(() => {
    const raw = cells[cells.length - 1]?.date
    const date = raw ? new Date(raw) : new Date()
    return Number.isNaN(date.getTime()) ? new Date() : date
  }, [cells])

  const uptimes = cells.flatMap((day) => (typeof day.uptime === "number" ? [day.uptime] : []))
  const average =
    uptimes.length > 0 ? uptimes.reduce((sum, value) => sum + value, 0) / uptimes.length : null
  const upCount = cells.filter((day) => day.status === "up").length
  const summary =
    average !== null
      ? `${average.toFixed(2)}% AVG UPTIME`
      : cells.length > 0
        ? `${Math.round((upCount / cells.length) * 100)}% OPERATIONAL`
        : "NO DATA"

  const activeIndex = hovered ?? selected ?? cells.length - 1
  const activeDay = cells[activeIndex]
  const cellHeight = size === "sm" ? "h-11 sm:h-6" : size === "lg" ? "h-11 sm:h-10" : "h-11 sm:h-8"

  const describe = (day: UptimeStripDay, index: number) => {
    const fallback = new Date(end.getTime() - (cells.length - 1 - index) * DAY_MS)
    const parts = [
      formatDate(day.date, fallback),
      STATUS_LABEL[day.status],
    ]
    if (typeof day.uptime === "number") parts.push(`${day.uptime.toFixed(2)}% uptime`)
    if (day.label) parts.push(day.label)
    return parts.join(": ")
  }

  return (
    <div
      data-slot="uptime-strip"
      className={cn(uptimeStripVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-baseline justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <Pulse size={16} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
          <span className="truncate">
            {title}
            {service ? <span className="text-muted-foreground"> - {service}</span> : null}
          </span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {summary} / {cells.length} DAYS
        </p>
      </div>

      <div
        role="group"
        aria-label={`${title}: ${summary} over ${cells.length} days`}
        onMouseLeave={() => setHovered(null)}
        className="s02-overlay-in flex gap-[3px]"
      >
        {cells.map((day, index) => (
          <button
            key={index}
            type="button"
            data-slot="uptime-strip-cell"
            data-status={day.status}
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
            onClick={() => {
              setSelected(index)
              onDaySelect?.(day, index)
            }}
            className={cn(
              "min-h-11 min-w-0 flex-1 rounded-sm transition-[opacity,transform] duration-150 ease-[var(--ease-snappy)] hover:-translate-y-0.5 hover:opacity-80 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-95 motion-reduce:transition-none motion-reduce:transform-none sm:min-h-0",
              STATUS_CLASS[day.status],
              cellHeight,
              selected === index && "ring-2 ring-ring/70 ring-offset-1 ring-offset-card",
            )}
          />
        ))}
      </div>

      <div aria-live="polite" className="flex min-w-0 items-center justify-between gap-3">
        <p className="truncate font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {activeDay ? describe(activeDay, activeIndex) : "No days to show"}
        </p>
        <p className="shrink-0 font-dotmatrix text-[0.625rem] text-muted-foreground tabular-nums">
          {cells[0] ? formatDate(cells[0].date, new Date(end.getTime() - (cells.length - 1) * DAY_MS)) : ""}
        </p>
      </div>

      {showLegend ? (
        <div aria-hidden className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          {LEGEND.map((status) => (
            <span key={status} className="flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
              <span className={cn("size-2.5 rounded-sm", STATUS_CLASS[status])} />
              {STATUS_LABEL[status]}
            </span>
          ))}
        </div>
      ) : null}

      {children}
    </div>
  )
}

export { UptimeStrip }
