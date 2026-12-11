import * as React from "react"
import { ActivityIcon as Pulse } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { statusStripVariants, type StatusStripVariantProps } from "./status-strip.variants"
import type { StatusStripDay, StatusStripProps, StatusStripStatus } from "./status-strip.types"

const DAY_MS = 86_400_000

const LABEL: Record<StatusStripStatus, string> = {
  operational: "Operational",
  degraded: "Degraded",
  outage: "Outage",
  maintenance: "Maintenance",
  paused: "Paused",
  unknown: "No data",
}

const CLASS: Record<StatusStripStatus, string> = {
  operational: "bg-rx-emerald",
  degraded: "bg-rx-amber",
  outage: "bg-rx-rose",
  maintenance: "bg-rx-sky",
  paused: "bg-muted-foreground/50",
  unknown: "bg-muted",
}

const LEGEND: StatusStripStatus[] = ["operational", "degraded", "outage", "maintenance", "paused", "unknown"]

function sampleDays(count: number, end: Date): StatusStripDay[] {
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(end.getTime() - (count - 1 - index) * DAY_MS)
    if (index === count - 21) return { date, status: "outage", incidents: 3, label: "INC-902" }
    if (index === count - 20) return { date, status: "degraded", incidents: 1 }
    if (index === 18) return { date, status: "maintenance", incidents: 0 }
    if (index === 55) return { date, status: "paused" }
    return { date, status: "operational", incidents: 0 }
  })
}

function formatDate(value: string | Date | undefined, fallback: Date) {
  const date = value ? new Date(value) : fallback
  if (Number.isNaN(date.getTime())) return String(value ?? "")
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(date)
}

function StatusStrip({
  className,
  variant = "default",
  size = "md",
  title = "Status",
  days,
  endDate,
  showLegend = true,
  onDayHover,
  onDaySelect,
  children,
  ...props
}: StatusStripProps & StatusStripVariantProps) {
  const [hovered, setHovered] = React.useState<number | null>(null)
  const [selected, setSelected] = React.useState<number | null>(null)

  const cells = React.useMemo<StatusStripDay[]>(() => {
    if (days?.length) return days
    const end = endDate ? new Date(endDate) : new Date()
    end.setHours(0, 0, 0, 0)
    return sampleDays(90, end)
  }, [days, endDate])

  const operational = cells.filter((day) => day.status === "operational").length
  const incidents = cells.reduce((sum, day) => sum + (day.incidents ?? 0), 0)
  const percent = cells.length ? Math.round((operational / cells.length) * 100) : 0
  const summary = `${percent}% OPERATIONAL`
  const activeIndex = hovered ?? selected ?? cells.length - 1
  const activeDay = cells[activeIndex]
  /* 44px tall on touch widths, denser once a fine pointer is available. */
  const cellHeight =
    size === "sm"
      ? "min-h-11 sm:min-h-6"
      : size === "lg"
        ? "min-h-11 sm:min-h-10"
        : "min-h-11 sm:min-h-8"

  const describe = (day: StatusStripDay, index: number) => {
    const fallback = new Date(Date.now() - (cells.length - 1 - index) * DAY_MS)
    const parts = [formatDate(day.date, fallback), LABEL[day.status]]
    if (typeof day.incidents === "number") parts.push(`${day.incidents} incident${day.incidents === 1 ? "" : "s"}`)
    if (day.label) parts.push(day.label)
    return parts.join(": ")
  }

  return (
    <div data-slot="status-strip" className={cn(statusStripVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-baseline justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <Pulse size={16} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
          <span className="truncate">{title}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {summary} - {incidents} INCIDENTS
        </p>
      </div>

      <div className="min-w-0 overflow-x-auto overscroll-x-contain">
        <div
          role="group"
          aria-label={`${title}: ${summary}, ${incidents} incidents over ${cells.length} days`}
          className="flex min-w-[30rem] gap-[3px]"
        >
        {cells.map((day, index) => (
          <button
            key={index}
            type="button"
            data-slot="status-strip-cell"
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
              "min-w-0 flex-1 rounded-sm transition-[opacity,transform] duration-150 ease-[var(--ease-snappy)] hover:-translate-y-0.5 hover:opacity-80 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.97] motion-reduce:transform-none",
              CLASS[day.status],
              cellHeight,
              selected === index && "ring-2 ring-ring/70 ring-offset-1 ring-offset-card",
            )}
          />
        ))}
        </div>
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
        </div>
      ) : null}

      {children}
    </div>
  )
}

export { StatusStrip }
