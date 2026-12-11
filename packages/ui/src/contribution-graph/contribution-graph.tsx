import * as React from "react"
import { GitPullRequestIcon as GitPullRequest } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { contributionGraphVariants, type ContributionGraphVariantProps } from "./contribution-graph.variants"
import type { ContributionGraphDay, ContributionGraphProps } from "./contribution-graph.types"

const DAY_MS = 86_400_000
const CELL = 0.625
const GAP = 0.1875
const WEEKDAY_COL = 1.5
const COL = CELL + GAP
const WEEKDAY_LABELS = [
  { row: 2, label: "Mon" },
  { row: 4, label: "Wed" },
  { row: 6, label: "Fri" },
] as const

function levelFill(level: number) {
  if (level <= 0) return "var(--muted)"
  const strength = [0, 24, 44, 68, 100][level]
  return `color-mix(in oklab, var(--brand) ${strength}%, var(--muted))`
}

function sampleData(count: number, end: Date): ContributionGraphDay[] {
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(end.getTime() - (count - 1 - index) * DAY_MS)
    const weekend = date.getDay() === 0 || date.getDay() === 6
    const noise = Math.abs(Math.sin(index * 12.9898) * 43758.5453) % 1
    const ramp = 0.5 + (index / count) * 0.5
    const countValue = Math.max(0, Math.round((weekend ? noise * 3 : 1 + noise * 11) * ramp))
    return { date, count: countValue }
  })
}

function ContributionGraph({
  className,
  variant = "default",
  size = "md",
  title = "Contributions",
  data,
  weeks = 52,
  endDate,
  unit = "contributions",
  showLegend = true,
  onDayHover,
  onDaySelect,
  children,
  ...props
}: ContributionGraphProps & ContributionGraphVariantProps) {
  const [hovered, setHovered] = React.useState<number | null>(null)
  const [selected, setSelected] = React.useState<number | null>(null)

  const cells = React.useMemo<ContributionGraphDay[]>(() => {
    if (data?.length) return data
    const end = endDate ? new Date(endDate) : new Date()
    end.setHours(0, 0, 0, 0)
    return sampleData(Math.max(1, weeks) * 7, end)
  }, [data, endDate, weeks])

  const start = React.useMemo(() => {
    const raw = cells[0]?.date ? new Date(cells[0].date) : new Date()
    const base = Number.isNaN(raw.getTime()) ? new Date() : raw
    base.setHours(0, 0, 0, 0)
    return base
  }, [cells])

  const max = Math.max(1, ...cells.map((cell) => cell.count))
  const total = cells.reduce((sum, cell) => sum + Math.max(0, cell.count), 0)
  const activeDays = cells.filter((cell) => cell.count > 0).length
  const columns = Math.ceil((start.getDay() + cells.length) / 7)
  const gridWidth = columns * COL - GAP
  const gridLeft = WEEKDAY_COL + GAP

  const monthFormatter = React.useMemo(() => new Intl.DateTimeFormat("en-US", { month: "short" }), [])
  const dayFormatter = React.useMemo(
    () => new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }),
    [],
  )

  const months = React.useMemo(() => {
    const labels: { column: number; label: string }[] = []
    for (let column = 0; column < columns; column++) {
      const weekStart = new Date(start.getTime() + (column * 7 - start.getDay()) * DAY_MS)
      const previous =
        column === 0 ? null : new Date(start.getTime() + ((column - 1) * 7 - start.getDay()) * DAY_MS)
      if (!previous || previous.getMonth() !== weekStart.getMonth()) {
        labels.push({ column, label: monthFormatter.format(weekStart) })
      }
    }
    return labels
  }, [columns, monthFormatter, start])

  const activeIndex = hovered ?? selected
  const activeDay = activeIndex !== null ? cells[activeIndex] : undefined

  const describe = (day: ContributionGraphDay, index: number) => {
    const date = day.date ? new Date(day.date) : new Date(start.getTime() + index * DAY_MS)
    const dateText = Number.isNaN(date.getTime()) ? String(day.date ?? "") : dayFormatter.format(date)
    return `${dateText}: ${Math.max(0, day.count)} ${unit}${day.label ? ` - ${day.label}` : ""}`
  }

  return (
    <div data-slot="contribution-graph" className={cn(contributionGraphVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-baseline justify-between gap-3">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <GitPullRequest size={16} weight="light" aria-hidden className="shrink-0 text-brand" />
          <span className="truncate">{title}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {total.toLocaleString()} {unit.toUpperCase()}
        </p>
      </div>

      <p aria-live="polite" className="truncate font-dotmatrix text-xs text-muted-foreground tabular-nums">
        <span
          key={activeIndex ?? "total"}
          className="s02-overlay-in inline-block truncate motion-reduce:animate-none"
        >
          {activeDay && activeIndex !== null
            ? describe(activeDay, activeIndex)
            : `${total.toLocaleString()} ${unit} in ${activeDays} active days - hover a cell`}
        </span>
      </p>

      <div
        role="group"
        tabIndex={0}
        aria-label={`${title}: ${total.toLocaleString()} ${unit} across ${activeDays} active days. Scroll horizontally to see every week.`}
        className="w-full overflow-x-auto pb-0.5 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <div className="relative pt-4" style={{ width: `calc(${gridLeft + gridWidth}rem)` }}>
          {months.map((month) => (
            <span
              key={`${month.column}-${month.label}`}
              aria-hidden
              className="absolute top-0 font-dotmatrix text-[0.625rem] text-muted-foreground uppercase"
              style={{ left: `${gridLeft + month.column * COL}rem` }}
            >
              {month.label}
            </span>
          ))}

          <div className="flex" style={{ gap: `${GAP}rem` }}>
            <div
              aria-hidden
              className="grid shrink-0 font-dotmatrix text-[0.625rem] leading-none text-muted-foreground uppercase"
              style={{ width: `${WEEKDAY_COL}rem`, gridTemplateRows: `repeat(7, ${CELL}rem)`, rowGap: `${GAP}rem` }}
            >
              {WEEKDAY_LABELS.map((day) => (
                <span key={day.label} className="self-center" style={{ gridRowStart: day.row }}>
                  {day.label}
                </span>
              ))}
            </div>

            <div
              className="grid"
              style={{
                gridTemplateColumns: `repeat(${columns}, ${CELL}rem)`,
                gridTemplateRows: `repeat(7, ${CELL}rem)`,
                gap: `${GAP}rem`,
              }}
            >
              {cells.map((day, index) => {
                const offset = start.getDay() + index
                const level = day.count <= 0 ? 0 : Math.max(1, Math.min(4, Math.ceil((day.count / max) * 4)))
                const label = describe(day, index)
                return (
                  <button
                    key={index}
                    type="button"
                    tabIndex={-1}
                    data-slot="contribution-graph-cell"
                    data-level={level}
                    data-selected={selected === index || undefined}
                    data-hovered={hovered === index || undefined}
                    title={label}
                    aria-label={label}
                    aria-pressed={selected === index}
                    style={{
                      background: levelFill(level),
                      gridColumnStart: Math.floor(offset / 7) + 1,
                      gridRowStart: (offset % 7) + 1,
                      animationDelay: `${Math.min(index, 270)}ms`,
                    }}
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
                    className="s02-overlay-in rounded-[3px] transition-[opacity,transform] duration-150 ease-[var(--ease-snappy)] hover:scale-110 focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none active:scale-95 motion-reduce:transform-none motion-reduce:animate-none"
                  />
                )
              })}
            </div>
          </div>
        </div>
      </div>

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

export { ContributionGraph }
