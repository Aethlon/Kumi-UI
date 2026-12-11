import * as React from "react"

import { cn } from "@kumi/utils"

/*
 * ActivityHeatmap — a 53-week calendar grid. One cell per day, columns are
 * weeks, rows are weekdays, so position carries the date. Month labels across
 * the top and weekday labels down the left make the grid readable without
 * hovering; the readout above reports active days, not a made-up count.
 *
 * `levels` is oldest → newest, one entry per day (0–4). `startDate` anchors
 * the first cell so the labels are true; it defaults to one year back.
 */

const DAY_MS = 86_400_000
const MAX_LEVEL = 4

const CELL = 0.625 // rem — one day
const GAP = 0.1875 // rem — between days
const WEEKDAY_COL = 1.5 // rem — "MON" gutter
const COL = CELL + GAP
const GRID_LEFT = WEEKDAY_COL + GAP

const WEEKDAY_LABELS = [
  { row: 2, label: "Mon" },
  { row: 4, label: "Wed" },
  { row: 6, label: "Fri" },
] as const

function clampLevel(level: number) {
  return Math.max(0, Math.min(MAX_LEVEL, Math.round(level)))
}

/* Level → fill. A single brand ramp over the muted surface: 0 is empty,
   4 is the accent itself. Nothing else in the grid carries colour. */
function levelFill(level: number) {
  if (level <= 0) return "color-mix(in oklab, var(--muted) 80%, transparent)"
  const strength = [0, 24, 44, 68, 100][level]
  return `color-mix(in oklab, var(--brand) ${strength}%, var(--muted))`
}

/* Deterministic sample used only when no data is passed: weekdays busier
   than weekends, older weeks slightly quieter. */
function sampleLevels(count: number, end: Date) {
  return Array.from({ length: count }, (_, index) => {
    const day = new Date(end.getTime() - (count - 1 - index) * DAY_MS).getDay()
    const weekend = day === 0 || day === 6
    const noise = Math.abs(Math.sin(index * 12.9898) * 43758.5453) % 1
    const ramp = 0.55 + (index / count) * 0.45
    const level = (weekend ? noise * 2 : 0.9 + noise * 3.1) * ramp
    return Math.min(MAX_LEVEL, Math.round(level))
  })
}

function ActivityHeatmap({
  levels,
  startDate,
  totalLabel,
  className,
}: {
  /** One level (0–4) per day, oldest first. Defaults to a 52-week sample. */
  levels?: number[]
  /** Date of the first cell. Defaults to 52 weeks before today. */
  startDate?: Date | string
  /** Overrides the header readout (e.g. "1,204 commits"). */
  totalLabel?: string
  className?: string
}) {
  const cells = React.useMemo(() => {
    if (levels?.length) return levels.map(clampLevel)
    const end = new Date()
    return sampleLevels(52 * 7, end)
  }, [levels])

  const start = React.useMemo(() => {
    const base = startDate
      ? new Date(startDate)
      : new Date(Date.now() - (cells.length - 1) * DAY_MS)
    base.setHours(0, 0, 0, 0)
    return base
  }, [startDate, cells.length])

  const columns = Math.ceil((start.getDay() + cells.length) / 7)
  const activeDays = cells.reduce((sum, level) => sum + (level > 0 ? 1 : 0), 0)
  const lastDate = new Date(start.getTime() + (cells.length - 1) * DAY_MS)

  const monthFormatter = React.useMemo(
    () => new Intl.DateTimeFormat(undefined, { month: "short" }),
    [],
  )
  const dayFormatter = React.useMemo(
    () => new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }),
    [],
  )

  /* One label per calendar month, placed over the week column where it starts. */
  const months = React.useMemo(() => {
    const labels: { column: number; label: string }[] = []
    for (let column = 0; column < columns; column++) {
      const weekStart = new Date(
        start.getTime() + (column * 7 - start.getDay()) * DAY_MS,
      )
      const previous =
        column === 0
          ? null
          : new Date(start.getTime() + ((column - 1) * 7 - start.getDay()) * DAY_MS)
      if (!previous || previous.getMonth() !== weekStart.getMonth()) {
        labels.push({ column, label: monthFormatter.format(weekStart) })
      }
    }
    return labels
  }, [columns, monthFormatter, start])

  const [hovered, setHovered] = React.useState<{ label: string; level: number } | null>(null)

  const gridWidth = columns * COL - GAP

  return (
    <div
      data-slot="activity-heatmap"
      className={cn("flex w-full max-w-xl flex-col gap-2.5", className)}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro">Activity</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {totalLabel ?? `${activeDays} / ${cells.length} ACTIVE DAYS`}
        </p>
      </div>

      <div
        role="group"
        tabIndex={0}
        aria-label={`Activity from ${dayFormatter.format(start)} to ${dayFormatter.format(lastDate)}: ${activeDays} active days out of ${cells.length}. Scroll horizontally to see every week.`}
        className="overflow-x-auto pb-0.5 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <div
          className="relative pt-4"
          style={{ width: `calc(${GRID_LEFT + gridWidth}rem)` }}
        >
          {months.map((month) => (
            <span
              key={`${month.column}-${month.label}`}
              aria-hidden
              className="absolute top-0 font-dotmatrix text-[0.625rem] uppercase tracking-wide text-muted-foreground"
              style={{ left: `${GRID_LEFT + month.column * COL}rem` }}
            >
              {month.label}
            </span>
          ))}

          <div className="flex" style={{ gap: `${GAP}rem` }}>
            <div
              aria-hidden
              className="grid shrink-0 font-dotmatrix text-[0.625rem] uppercase leading-none text-muted-foreground"
              style={{
                width: `${WEEKDAY_COL}rem`,
                gridTemplateRows: `repeat(7, ${CELL}rem)`,
                rowGap: `${GAP}rem`,
              }}
            >
              {WEEKDAY_LABELS.map((day) => (
                <span
                  key={day.label}
                  className="self-center"
                  style={{ gridRowStart: day.row }}
                >
                  {day.label}
                </span>
              ))}
            </div>

            <div
              aria-hidden
              className="grid s02-list-in"
              style={{
                gridTemplateColumns: `repeat(${columns}, ${CELL}rem)`,
                gridTemplateRows: `repeat(7, ${CELL}rem)`,
                gap: `${GAP}rem`,
              }}
            >
              {cells.map((level, index) => {
                const offset = start.getDay() + index
                const date = new Date(start.getTime() + index * DAY_MS)
                const label = dayFormatter.format(date)
                return (
                  <span
                    key={index}
                    title={`${label}: level ${level} of ${MAX_LEVEL}`}
                    data-level={level}
                    onMouseEnter={() => setHovered({ label, level })}
                    onMouseLeave={() => setHovered(null)}
                    className="rounded-[2px] transition-opacity duration-150 ease-[var(--ease-snappy)] hover:opacity-70 motion-reduce:transition-none"
                    style={{
                      background: levelFill(level),
                      gridColumnStart: Math.floor(offset / 7) + 1,
                      gridRowStart: (offset % 7) + 1,
                    }}
                  />
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <p aria-live="polite" className="h-4 truncate font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {hovered ? `${hovered.label}: LEVEL ${hovered.level} OF ${MAX_LEVEL}` : `${activeDays} ACTIVE DAYS`}
      </p>

      <div
        aria-hidden
        className="flex items-center gap-1.5 self-end font-dotmatrix text-[0.625rem] uppercase text-muted-foreground"
      >
        Less
        {[0, 1, 2, 3, 4].map((level) => (
          <span
            key={level}
            className="size-2.5 rounded-[2px]"
            style={{ background: levelFill(level) }}
          />
        ))}
        More
      </div>
    </div>
  )
}

export { ActivityHeatmap }
