import * as React from "react"
import { CalendarBlankIcon as CalendarBlank } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { calendarHeatmapVariants, type CalendarHeatmapVariantProps } from "./calendar-heatmap.variants"
import type { CalendarHeatmapCell, CalendarHeatmapProps } from "./calendar-heatmap.types"

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const

function toKey(date: Date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, "0")
  const d = String(date.getDate()).padStart(2, "0")
  return `${y}-${m}-${d}`
}

function levelFill(level: number) {
  if (level <= 0) return "var(--muted)"
  const strength = [0, 24, 44, 68, 100][level]
  return `color-mix(in oklab, var(--brand) ${strength}%, var(--muted))`
}

function clampLevel(level: number) {
  return Math.max(0, Math.min(4, Math.round(level)))
}

function deriveLevel(value: number, max: number, explicit?: number) {
  if (typeof explicit === "number") return clampLevel(explicit)
  if (value <= 0 || max <= 0) return 0
  return clampLevel(Math.ceil((value / max) * 4))
}

function CalendarHeatmap({
  className,
  variant = "default",
  size = "md",
  title,
  month,
  data,
  maxValue,
  unit,
  showLegend = true,
  showWeekdays = true,
  onCellHover,
  onCellSelect,
  children,
  ...props
}: CalendarHeatmapProps & CalendarHeatmapVariantProps) {
  const [hoveredKey, setHoveredKey] = React.useState<string | null>(null)
  const [selectedKey, setSelectedKey] = React.useState<string | null>(null)

  const monthStart = React.useMemo(() => {
    const base = month ? new Date(month) : new Date()
    if (Number.isNaN(base.getTime())) return new Date()
    return new Date(base.getFullYear(), base.getMonth(), 1)
  }, [month])

  const daysInMonth = new Date(monthStart.getFullYear(), monthStart.getMonth() + 1, 0).getDate()
  const offset = (monthStart.getDay() + 6) % 7 // Monday-first
  const totalCells = Math.ceil((offset + daysInMonth) / 7) * 7

  const byKey = React.useMemo(() => {
    const map = new Map<string, CalendarHeatmapCell>()
    for (const cell of data ?? []) {
      const date = new Date(cell.date)
      if (!Number.isNaN(date.getTime())) map.set(toKey(date), cell)
    }
    return map
  }, [data])

  const monthCells = Array.from({ length: daysInMonth }, (_, index) => {
    const date = new Date(monthStart.getFullYear(), monthStart.getMonth(), index + 1)
    return { date, key: toKey(date), cell: byKey.get(toKey(date)) }
  })

  const max = maxValue ?? Math.max(0, ...monthCells.map((entry) => entry.cell?.value ?? 0))
  const total = monthCells.reduce((sum, entry) => sum + (entry.cell?.value ?? 0), 0)
  const activeDays = monthCells.filter((entry) => (entry.cell?.value ?? 0) > 0).length

  const monthLabel = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(monthStart)
  const dayLabel = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" })

  const activeKey = hoveredKey ?? selectedKey
  const activeEntry = activeKey ? monthCells.find((entry) => entry.key === activeKey) : undefined
  const activeCell = activeEntry?.cell

  const describe = (cell: CalendarHeatmapCell | undefined, date: Date) => {
    const value = cell?.value ?? 0
    const unitSuffix = unit ? ` ${unit}` : ""
    return `${dayLabel.format(date)}: ${value}${unitSuffix}${cell?.label ? ` - ${cell.label}` : ""}`
  }

  return (
    <div data-slot="calendar-heatmap" className={cn(calendarHeatmapVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-baseline justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <CalendarBlank size={16} weight="light" aria-hidden className="shrink-0 text-brand" />
          <span className="truncate">{title ?? monthLabel}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {total}
          {unit ? ` ${unit.toUpperCase()}` : ""} - {activeDays}/{daysInMonth} ACTIVE
        </p>
      </div>

      {showWeekdays ? (
        <div aria-hidden className="grid grid-cols-7 gap-1 font-dotmatrix text-[0.625rem] text-muted-foreground uppercase">
          {WEEKDAYS.map((day) => (
            <span key={day} className="text-center">
              {day}
            </span>
          ))}
        </div>
      ) : null}

      <div
        key={monthLabel}
        role="group"
        aria-label={`${monthLabel} activity: ${activeDays} active days`}
        className="grid grid-cols-7 gap-1 [animation:s02-fade-in_240ms_var(--ease-smooth)_both] motion-reduce:[animation:none]"
      >
        {Array.from({ length: totalCells }, (_, index) => {
          const dayIndex = index - offset
          if (dayIndex < 0 || dayIndex >= daysInMonth) {
            return <span key={`pad-${index}`} aria-hidden className="aspect-square rounded-md bg-muted/40" />
          }
          const entry = monthCells[dayIndex]
          const level = deriveLevel(entry.cell?.value ?? 0, max, entry.cell?.level)
          const label = describe(entry.cell, entry.date)
          const isActive = (hoveredKey ?? selectedKey) === entry.key
          return (
            <button
              key={entry.key}
              type="button"
              data-slot="calendar-heatmap-cell"
              data-date={entry.key}
              data-level={level}
              title={label}
              aria-label={label}
              aria-pressed={selectedKey === entry.key || undefined}
              style={{ background: levelFill(level) }}
              onMouseEnter={() => {
                setHoveredKey(entry.key)
                onCellHover?.(entry.cell ?? null, dayIndex)
              }}
              onFocus={() => {
                setHoveredKey(entry.key)
                onCellHover?.(entry.cell ?? null, dayIndex)
              }}
              onBlur={() => setHoveredKey(null)}
              onClick={() => {
                setSelectedKey(entry.key)
                if (entry.cell) onCellSelect?.(entry.cell, dayIndex)
                else onCellSelect?.({ date: entry.key, value: 0 }, dayIndex)
              }}
              className={cn(
                "aspect-square min-h-11 w-full rounded-md transition-[opacity,transform] duration-150 ease-[var(--ease-snappy)] hover:scale-105 focus-visible:scale-105 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-95 motion-reduce:transform-none motion-reduce:transition-none",
                isActive && "ring-2 ring-ring/70 ring-offset-1 ring-offset-card",
              )}
            />
          )
        })}
      </div>

      <p aria-live="polite" className="truncate font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {activeEntry ? describe(activeCell, activeEntry.date) : `Focus or select a day in ${monthLabel}`}
      </p>

      {showLegend ? (
        <div aria-hidden className="flex items-center gap-1.5 self-end font-dotmatrix text-[0.625rem] text-muted-foreground uppercase">
          Less
          {[0, 1, 2, 3, 4].map((level) => (
            <span key={level} className="size-2.5 rounded-[3px]" style={{ background: levelFill(level) }} />
          ))}
          More
        </div>
      ) : null}

      {children}
    </div>
  )
}

export { CalendarHeatmap }
