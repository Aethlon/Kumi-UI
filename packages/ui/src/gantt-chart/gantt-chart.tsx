import * as React from "react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../table/table"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../tooltip/tooltip"
/* Gantt Chart — a real schedule: dates, a computed scale, milestones and
   dependencies. Monochrome + the single brand accent; status is never a
   reactive hue.

   Row geometry is fixed so dependency elbows can use percentages:
   mobile rows are 56px (label above the bar), desktop rows 48px.
   The bar line sits 41px / 24px from each row's top. */
const ROW_MOBILE = 56
const ROW_DESKTOP = 48
const BAR_CENTER_MOBILE = 41
const BAR_CENTER_DESKTOP = 24

const DATE_SHORT = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
})
const DATE_FULL = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
})
const MONTH_SHORT = new Intl.DateTimeFormat("en-GB", { month: "short" })
const MONTH_YEAR = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "2-digit",
})

const DAY_MS = 86_400_000

/* Public contract. `./gantt-chart.types.ts` re-exports these for the folder
   contract; index.ts exposes them through the package barrel. */
export type GanttTaskStatus =
  | "complete"
  | "on-track"
  | "at-risk"
  | "pending"

export interface GanttRange {
  /** First day of the timeline: an ISO date or a day index. */
  from: string | number
  /** Last day of the timeline: an ISO date or a day index. */
  to: string | number
}

export interface GanttTask {
  /** Stable id. Defaults to the label; dependencies may reference either. */
  id?: string
  label: string
  /** ISO date ("2026-11-16") or a day index from the timeline start. */
  start: string | number
  /** ISO end date or day index. Provide this or `duration`. */
  end?: string | number
  /** Length in days when `end` is omitted. Defaults to one day. */
  duration?: number
  /** Completion, 0–100. Defaults to 100 for complete tasks, 0 otherwise. */
  progress?: number
  /** Defaults to "pending". */
  status?: GanttTaskStatus
  /** Draws a point-in-time diamond instead of a bar. */
  milestone?: boolean
  /** Ids or labels of tasks that must finish first. */
  dependencies?: string[]
  /** Shown under the label on wide layouts and in the tooltip/table. */
  assignee?: string
}

export interface GanttChartProps {
  tasks: GanttTask[]
  /** Timeline window; computed from the tasks when omitted. */
  range?: GanttRange
  /** Additional classes merged onto the root figure. */
  className?: string
}

const STATUS_ORDER: GanttTaskStatus[] = [
  "complete",
  "on-track",
  "at-risk",
  "pending",
]

const STATUS_META: Record<
  GanttTaskStatus,
  { label: string; track: string; fill: string; dot: string; milestone: string }
> = {
  complete: {
    label: "Complete",
    track: "bg-brand/25",
    fill: "bg-brand",
    dot: "bg-brand",
    milestone: "bg-brand",
  },
  "on-track": {
    label: "On track",
    track: "bg-brand/15",
    fill: "bg-brand",
    dot: "bg-brand/50",
    milestone: "bg-brand",
  },
  "at-risk": {
    label: "At risk",
    track: "bg-muted-foreground/15 ring-1 ring-brand/60 ring-inset",
    fill: "bg-muted-foreground/60",
    dot: "bg-muted-foreground/40 ring-1 ring-brand/60",
    milestone: "bg-brand/40 ring-1 ring-brand/70",
  },
  pending: {
    label: "Pending",
    track: "bg-muted-foreground/10",
    fill: "bg-muted-foreground/40",
    dot: "bg-muted-foreground/40",
    milestone: "bg-background ring-1 ring-brand/60",
  },
}

interface GanttTick {
  offset: number
  label: string
}

interface ResolvedTask {
  key: string
  id?: string
  label: string
  status: GanttTaskStatus
  progress: number
  milestone: boolean
  assignee?: string
  dependencies: string[]
  startDay: number
  endDay: number
  startLabel: string
  endLabel: string
}

interface ResolvedChart {
  tasks: ResolvedTask[]
  totalDays: number
  todayOffset: number | null
  todayDate: Date | null
  ticks: GanttTick[]
  rangeLabel: string
  durationLabel: string
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function addDays(date: Date, days: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days)
}

function parseISODate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim())
  if (!match) return null
  const year = Number(match[1])
  const month = Number(match[2]) - 1
  const day = Number(match[3])
  const date = new Date(year, month, day)
  return date.getFullYear() === year &&
    date.getMonth() === month &&
    date.getDate() === day
    ? date
    : null
}

function daysBetween(from: Date, to: Date) {
  return Math.round(
    (startOfDay(to).getTime() - startOfDay(from).getTime()) / DAY_MS,
  )
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function percentOf(day: number, totalDays: number) {
  return clamp((day / Math.max(1, totalDays)) * 100, 0, 100)
}

function formatDuration(totalDays: number) {
  if (totalDays >= 14) {
    const weeks = Math.round(totalDays / 7)
    return `${weeks} ${weeks === 1 ? "week" : "weeks"}`
  }
  return `${totalDays} ${totalDays === 1 ? "day" : "days"}`
}

function buildDateTicks(from: Date, span: number): GanttTick[] {
  if (span <= 6) {
    return Array.from({ length: span + 1 }, (_, day) => ({
      offset: day,
      label: DATE_SHORT.format(addDays(from, day)).toUpperCase(),
    }))
  }

  if (span <= 10) {
    const ticks: GanttTick[] = [
      { offset: 0, label: DATE_SHORT.format(from).toUpperCase() },
    ]
    for (let day = 2; day < span; day += 2) {
      ticks.push({
        offset: day,
        label: DATE_SHORT.format(addDays(from, day)).toUpperCase(),
      })
    }
    return ticks
  }

  const ticks: GanttTick[] = [
    { offset: 0, label: DATE_SHORT.format(from).toUpperCase() },
  ]

  if (span <= 42) {
    for (let day = 7; day < span; day += 7) {
      ticks.push({
        offset: day,
        label: DATE_SHORT.format(addDays(from, day)).toUpperCase(),
      })
    }
    return ticks
  }

  if (span <= 120) {
    for (let day = 14; day < span; day += 14) {
      ticks.push({
        offset: day,
        label: DATE_SHORT.format(addDays(from, day)).toUpperCase(),
      })
    }
    return ticks
  }

  /* Calendar month boundaries read better than drifting 30-day steps.
     The start date lives in the caption, so the first tick is the first
     month boundary — this keeps "16 NOV" from colliding with "DEC". */
  const withYear = span > 330
  ticks.length = 0
  let cursor = new Date(from.getFullYear(), from.getMonth() + 1, 1)
  for (let guard = 0; guard < 240; guard += 1) {
    const offset = daysBetween(from, cursor)
    if (offset >= span) break
    if (offset > 0) {
      ticks.push({
        offset,
        label: (withYear ? MONTH_YEAR : MONTH_SHORT)
          .format(cursor)
          .toUpperCase(),
      })
    }
    cursor = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1)
  }
  return ticks
}

function buildIndexTicks(span: number): GanttTick[] {
  const step = Math.max(1, Math.ceil(span / 6))
  const ticks: GanttTick[] = []
  for (let offset = 0; offset <= span; offset += step) {
    ticks.push({ offset, label: `D${offset + 1}` })
  }
  return ticks
}

function makeTask(
  task: GanttTask,
  index: number,
  startDay: number,
  endDay: number,
  startLabel: string,
  endLabel: string,
): ResolvedTask {
  const status = task.status ?? "pending"
  return {
    key: `${task.id ?? task.label}-${index}`,
    id: task.id,
    label: task.label,
    status,
    progress: task.milestone
      ? 0
      : clamp(task.progress ?? (status === "complete" ? 100 : 0), 0, 100),
    milestone: task.milestone === true,
    assignee: task.assignee,
    dependencies: task.dependencies ?? [],
    startDay,
    endDay,
    startLabel,
    endLabel,
  }
}

function resolveChart(
  tasks: GanttTask[],
  range: GanttRange | undefined,
  today: Date,
): ResolvedChart {
  const hasDateInput = tasks.some(
    (task) => typeof task.start === "string" || typeof task.end === "string",
  )
  const mode: "date" | "index" =
    range && typeof range.from === "string"
      ? "date"
      : range && typeof range.from === "number"
        ? "index"
        : hasDateInput
          ? "date"
          : "index"

  if (mode === "index") {
    const starts = tasks.map((task) =>
      typeof task.start === "number" ? task.start : 0,
    )
    const ends = tasks.map((task) => {
      const start = typeof task.start === "number" ? task.start : 0
      if (task.milestone) return start
      if (typeof task.end === "number") return Math.max(start, task.end)
      return start + Math.max(1, task.duration ?? 1)
    })
    const from =
      typeof range?.from === "number"
        ? range.from
        : starts.length
          ? Math.min(...starts)
          : 0
    const to =
      typeof range?.to === "number"
        ? Math.max(from + 1, range.to)
        : ends.length
          ? Math.max(from + 1, ...ends)
          : from + 1
    const totalDays = to - from

    return {
      totalDays,
      todayOffset: null,
      todayDate: null,
      ticks: buildIndexTicks(totalDays),
      rangeLabel: `Day ${from + 1} — Day ${to + 1}`,
      durationLabel: formatDuration(totalDays),
      tasks: tasks.map((task, index) => {
        const start = typeof task.start === "number" ? task.start : 0
        const end = task.milestone
          ? start
          : typeof task.end === "number"
            ? Math.max(start, task.end)
            : start + Math.max(1, task.duration ?? 1)
        const startLabel = `Day ${start + 1}`
        return makeTask(
          task,
          index,
          start - from,
          end - from,
          startLabel,
          task.milestone ? startLabel : `Day ${end + 1}`,
        )
      }),
    }
  }

  const explicitFrom =
    range && typeof range.from === "string" ? parseISODate(range.from) : null
  const parsedStarts = tasks
    .map((task) =>
      typeof task.start === "string" ? parseISODate(task.start) : null,
    )
    .filter((date): date is Date => date !== null)
  const fallback = startOfDay(today)
  const fromDate =
    explicitFrom ??
    (parsedStarts.length
      ? new Date(Math.min(...parsedStarts.map((date) => date.getTime())))
      : fallback)

  const withDates = tasks.map((task, index) => {
    const parsedStart =
      typeof task.start === "string"
        ? parseISODate(task.start)
        : addDays(fromDate, typeof task.start === "number" ? task.start : 0)
    const startDate = parsedStart ?? fromDate
    let endDate = startDate
    if (!task.milestone) {
      if (task.end !== undefined) {
        const parsedEnd =
          typeof task.end === "string"
            ? parseISODate(task.end)
            : addDays(fromDate, task.end)
        endDate = parsedEnd && parsedEnd > startDate ? parsedEnd : startDate
      } else {
        endDate = addDays(startDate, Math.max(1, task.duration ?? 1))
      }
    }
    return { task, index, startDate, endDate }
  })

  const explicitTo =
    range && typeof range.to === "string" ? parseISODate(range.to) : null
  const maxEnd = withDates.reduce(
    (latest, item) => (item.endDate > latest ? item.endDate : latest),
    fromDate,
  )
  const toDate = explicitTo && explicitTo > fromDate ? explicitTo : maxEnd
  const totalDays = Math.max(1, daysBetween(fromDate, toDate))
  const todayOffset = daysBetween(fromDate, startOfDay(today))
  const todayInside = todayOffset >= 0 && todayOffset <= totalDays

  return {
    totalDays,
    todayOffset: todayInside ? todayOffset : null,
    todayDate: todayInside ? startOfDay(today) : null,
    ticks: buildDateTicks(fromDate, totalDays),
    rangeLabel: `${DATE_FULL.format(fromDate)} — ${DATE_FULL.format(toDate)}`,
    durationLabel: formatDuration(totalDays),
    tasks: withDates.map(({ task, index, startDate, endDate }) =>
      makeTask(
        task,
        index,
        daysBetween(fromDate, startDate),
        daysBetween(fromDate, endDate),
        DATE_FULL.format(startDate),
        DATE_FULL.format(endDate),
      ),
    ),
  }
}

function statusLookup(tasks: ResolvedTask[]) {
  const lookup = new Map<string, number>()
  tasks.forEach((task, index) => {
    if (!lookup.has(task.label)) lookup.set(task.label, index)
    if (task.id && !lookup.has(task.id)) lookup.set(task.id, index)
  })
  return lookup
}

/* Shared bar button body: a 44px hit/focus target around the 12px bar.
   The bar is a time span, so it deliberately carries no progressbar role —
   the percentage is text in the tooltip, label row and hidden table. */
function GanttBar({
  task,
  left,
  width,
  mounted,
  index,
}: {
  task: ResolvedTask
  left: number
  width: number
  mounted: boolean
  index: number
}) {
  const meta = STATUS_META[task.status]
  return (
    <TooltipTrigger
      render={
        <button
          type="button"
          aria-label={`${task.label}, ${task.startLabel} to ${task.endLabel}, ${task.progress}% complete, ${meta.label.toLowerCase()}${task.assignee ? `, ${task.assignee}` : ""}`}
          className="absolute top-1/2 h-11 -translate-y-1/2 touch-manipulation rounded-full outline-none transition-[background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted/25 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
          style={{ left: `${left}%`, width: `${width}%`, minWidth: "0.6rem" }}
        >
          <span
            aria-hidden
            className={cn(
              "absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 overflow-hidden rounded-full transition-[background-color] duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
              meta.track,
            )}
          >
            {task.progress > 0 ? (
              <span
                className={cn(
                  "absolute inset-y-[2px] left-[2px] rounded-full transition-[width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                  meta.fill,
                )}
                style={{
                  width: mounted ? `calc((100% - 4px) * ${task.progress / 100})` : "0%",
                  transitionDelay: `${Math.min(index * 40, 240)}ms`,
                }}
              />
            ) : null}
          </span>
        </button>
      }
    />
  )
}

function GanttMilestone({
  task,
  left,
}: {
  task: ResolvedTask
  left: number
}) {
  const meta = STATUS_META[task.status]
  return (
    <TooltipTrigger
      render={
        <button
          type="button"
          aria-label={`${task.label} milestone, ${task.startLabel}, ${meta.label.toLowerCase()}${task.assignee ? `, ${task.assignee}` : ""}`}
          className="absolute top-1/2 size-11 -translate-x-1/2 -translate-y-1/2 touch-manipulation rounded-full outline-none transition-[background-color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted/25 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
          style={{ left: `${left}%` }}
        >
          <span
            aria-hidden
            className={cn(
              "absolute top-1/2 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[1px]",
              meta.milestone,
            )}
          />
        </button>
      }
    />
  )
}

function taskTooltip(task: ResolvedTask) {
  const meta = STATUS_META[task.status]
  return (
    <TooltipContent side="top">
      <span className="flex flex-col gap-0.5 text-left">
        <span className="text-xs font-normal text-foreground">{task.label}</span>
        <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
          {task.milestone
            ? task.startLabel
            : `${task.startLabel} → ${task.endLabel}`}
        </span>
        <span className="text-[0.7rem] text-muted-foreground">
          {task.milestone
            ? `Milestone · ${meta.label}`
            : `${task.progress}% complete · ${meta.label}`}
          {task.assignee ? ` · ${task.assignee}` : ""}
        </span>
      </span>
    </TooltipContent>
  )
}

function GanttRow({
  task,
  totalDays,
  mounted,
  index,
}: {
  task: ResolvedTask
  totalDays: number
  mounted: boolean
  index: number
}) {
  const meta = STATUS_META[task.status]
  const left = percentOf(task.startDay, totalDays)
  const right = percentOf(task.endDay, totalDays)
  const width = Math.max(0, right - left)

  return (
    <div
      className="s02-overlay-in group/row grid h-14 grid-cols-1 content-center items-center gap-1.5 transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted/20 motion-reduce:animate-none sm:h-12 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-0"
      style={{ animationDelay: `${Math.min(index * 40, 240)}ms` }}
    >
      <div aria-hidden className="min-w-0 sm:pr-3">
        <div className="flex items-baseline gap-2">
          <span className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover/row:text-foreground">
            {task.label}
          </span>
          <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {task.milestone ? "—" : `${task.progress}%`}
          </span>
        </div>
        <div className="mt-0.5 hidden items-center gap-1.5 sm:flex">
          <Badge
            variant="outline"
            className="h-4 gap-1 rounded-full px-1.5 py-0"
          >
            <span
              aria-hidden
              className={cn("size-1 rounded-full", meta.dot)}
            />
            <span className="font-dotmatrix text-[0.6rem] tracking-wide uppercase">
              {meta.label}
            </span>
          </Badge>
          {task.assignee ? (
            <span className="min-w-0 truncate font-dotmatrix text-[0.6rem] text-muted-foreground">
              {task.assignee}
            </span>
          ) : null}
        </div>
      </div>

      <div className="relative h-3 w-full sm:h-full">
        {task.milestone ? (
          task.startDay >= 0 && task.startDay <= totalDays ? (
            <Tooltip>
              <GanttMilestone task={task} left={left} />
              {taskTooltip(task)}
            </Tooltip>
          ) : null
        ) : width > 0 ? (
          <Tooltip>
            <GanttBar task={task} left={left} width={width} mounted={mounted} index={index} />
            {taskTooltip(task)}
          </Tooltip>
        ) : null}
      </div>
    </div>
  )
}

function GanttDependencies({
  edges,
  tasks,
  totalDays,
  rowHeight,
  barCenter,
  className,
}: {
  edges: { from: number; to: number }[]
  tasks: ResolvedTask[]
  totalDays: number
  rowHeight: number
  barCenter: number
  className?: string
}) {
  const totalHeight = Math.max(1, tasks.length * rowHeight)
  const rowY = (index: number) =>
    ((index * rowHeight + barCenter) / totalHeight) * 100

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-y-0 z-20",
        className,
      )}
    >
      {edges.map(({ from, to }, edgeIndex) => {
        const predecessor = tasks[from]
        const successor = tasks[to]
        if (!predecessor || !successor) return null
        const fromX = predecessor.milestone
          ? percentOf(predecessor.startDay, totalDays)
          : percentOf(predecessor.endDay, totalDays)
        const toX = percentOf(successor.startDay, totalDays)
        const gap = Math.max(0.6, Math.min(1.5, Math.abs(toX - fromX) / 2))
        const corner = clamp(
          toX > fromX ? fromX + gap : toX - gap,
          0.2,
          99.8,
        )
        const yFrom = rowY(from)
        const yTo = rowY(to)
        const downward = yTo >= yFrom

        return (
          <React.Fragment key={`${from}-${to}-${edgeIndex}`}>
            <span
              className="absolute h-px bg-muted-foreground/35"
              style={{
                left: `${Math.min(fromX, corner)}%`,
                width: `${Math.abs(corner - fromX)}%`,
                top: `${yFrom}%`,
              }}
            />
            <span
              className={cn(
                "absolute border-muted-foreground/35",
                downward
                  ? "rounded-bl-[3px] border-b border-l"
                  : "rounded-tl-[3px] border-t border-l",
              )}
              style={{
                left: `${corner}%`,
                width: `${Math.abs(toX - corner)}%`,
                top: `${Math.min(yFrom, yTo)}%`,
                height: `${Math.abs(yTo - yFrom)}%`,
              }}
            />
          </React.Fragment>
        )
      })}
    </div>
  )
}

function GanttLegend({
  counts,
  milestones,
}: {
  counts: Record<GanttTaskStatus, number>
  milestones: number
}) {
  return (
    <ul className="flex flex-wrap items-center gap-1.5 border-t border-border/40 pt-3">
      {STATUS_ORDER.filter((status) => counts[status] > 0).map((status) => {
        const meta = STATUS_META[status]
        return (
          <li key={status}>
            <Badge
              variant="outline"
              className="h-5 gap-1.5 rounded-full px-2 py-0"
            >
              <span
                aria-hidden
                className={cn("size-1.5 rounded-full", meta.dot)}
              />
              <span className="text-micro leading-none">{meta.label}</span>
              <span className="font-dotmatrix text-[0.65rem] leading-none text-foreground tabular-nums">
                {counts[status]}
              </span>
            </Badge>
          </li>
        )
      })}
      {milestones > 0 ? (
        <li>
          <Badge variant="outline" className="h-5 gap-1.5 rounded-full px-2 py-0">
            <span
              aria-hidden
              className="size-1.5 rotate-45 rounded-[1px] bg-brand/40 ring-1 ring-brand/70"
            />
            <span className="text-micro leading-none">Milestone</span>
            <span className="font-dotmatrix text-[0.65rem] leading-none text-foreground tabular-nums">
              {milestones}
            </span>
          </Badge>
        </li>
      ) : null}
    </ul>
  )
}

function GanttTable({
  tasks,
  rangeLabel,
}: {
  tasks: ResolvedTask[]
  rangeLabel: string
}) {
  return (
    <div className="sr-only">
      <Table>
        <TableCaption>
          {`Schedule: ${rangeLabel}. Task, start, end, progress and status. Dates are inclusive.`}
        </TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead scope="col">Task</TableHead>
            <TableHead scope="col">Start</TableHead>
            <TableHead scope="col">End</TableHead>
            <TableHead scope="col">Progress</TableHead>
            <TableHead scope="col">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task) => (
            <TableRow key={task.key}>
              <TableHead scope="row" className="normal-case tracking-normal">
                {task.label}
                {task.milestone ? " (milestone)" : ""}
                {task.assignee ? ` — ${task.assignee}` : ""}
              </TableHead>
              <TableCell>{task.startLabel}</TableCell>
              <TableCell>{task.endLabel}</TableCell>
              <TableCell>
                {task.milestone ? "—" : `${task.progress}%`}
              </TableCell>
              <TableCell>{STATUS_META[task.status].label}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

function GanttChart({ tasks, range, className }: GanttChartProps) {
  const [mounted, setMounted] = React.useState(
    () =>
      typeof window !== "undefined" &&
      !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
  )

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const today = startOfDay(new Date())
  const chart = resolveChart(tasks, range, today)
  const lookup = statusLookup(chart.tasks)

  const counts = STATUS_ORDER.reduce(
    (result, status) => ({ ...result, [status]: 0 }),
    {} as Record<GanttTaskStatus, number>,
  )
  let milestones = 0
  for (const task of chart.tasks) {
    if (task.milestone) milestones += 1
    else counts[task.status] += 1
  }

  const edges: { from: number; to: number }[] = []
  for (const [to, task] of chart.tasks.entries()) {
    for (const dependency of task.dependencies) {
      const from = lookup.get(dependency)
      if (from !== undefined && from !== to) edges.push({ from, to })
    }
  }

  const summary =
    chart.tasks.length === 0
      ? "No tasks scheduled."
      : [
          `Schedule from ${chart.rangeLabel}`,
          `${chart.tasks.length} ${chart.tasks.length === 1 ? "task" : "tasks"}`,
          milestones > 0
            ? `${milestones} ${milestones === 1 ? "milestone" : "milestones"}`
            : null,
          counts["at-risk"] > 0 ? `${counts["at-risk"]} at risk` : null,
          chart.todayDate
            ? `today is ${DATE_FULL.format(chart.todayDate)}`
            : null,
        ]
          .filter(Boolean)
          .join(", ")
          .concat(".")

  return (
    <figure
      data-slot="gantt-chart"
      aria-label={summary}
      className={cn(
        "flex w-full max-w-3xl min-w-0 flex-col gap-3",
        className,
      )}
    >
      <figcaption className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          {chart.rangeLabel}
        </span>
        <span aria-hidden className="text-muted-foreground/50">
          /
        </span>
        <span className="font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
          {chart.durationLabel}
        </span>
        {chart.todayDate ? (
          <span className="ml-auto inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] tracking-wide text-brand uppercase">
            <span aria-hidden className="size-1.5 rounded-full bg-brand" />
            {`Today · ${DATE_SHORT.format(chart.todayDate)}`}
          </span>
        ) : null}
      </figcaption>

      {chart.tasks.length === 0 ? (
        <p className="py-8 text-sm font-normal text-muted-foreground">
          No tasks scheduled yet.
        </p>
      ) : (
        <TooltipProvider delay={300}>
          <div className="-mx-3 overflow-x-auto overscroll-x-contain pb-1">
            <div className="min-w-[28rem] px-3 sm:min-w-0">
              <div className="grid grid-cols-1 sm:grid-cols-[11rem_minmax(0,1fr)]">
                <span aria-hidden className="hidden sm:block" />
                <div className="relative h-6">
                  {chart.ticks.map((tick) => {
                    const position = percentOf(tick.offset, chart.totalDays)
                    return (
                      <span
                        key={tick.offset}
                        className={cn(
                          "absolute bottom-0 font-dotmatrix text-[0.6rem] tracking-widest whitespace-nowrap text-muted-foreground uppercase",
                          position < 4
                            ? "left-0"
                            : position > 88
                              ? "-translate-x-full"
                              : "-translate-x-1/2",
                        )}
                        style={{ left: `${position}%` }}
                      >
                        {tick.label}
                      </span>
                    )
                  })}
                </div>
              </div>

              <div className="relative">
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 right-0 left-0 z-0 sm:left-[11rem]"
                >
                  {chart.ticks.map((tick) => (
                    <span
                      key={tick.offset}
                      className="absolute inset-y-0 w-px bg-border/40"
                      style={{
                        left: `${percentOf(tick.offset, chart.totalDays)}%`,
                      }}
                    />
                  ))}
                </div>

                <div className="relative z-10">
                  {chart.tasks.map((task, index) => (
                    <GanttRow
                      key={task.key}
                      task={task}
                      totalDays={chart.totalDays}
                      mounted={mounted}
                      index={index}
                    />
                  ))}
                </div>

                {chart.todayOffset !== null ? (
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-y-0 right-0 left-0 z-20 sm:left-[11rem]"
                  >
                    <span
                      className="absolute top-0 bottom-0 w-px bg-brand/70"
                      style={{
                        left: `${percentOf(chart.todayOffset, chart.totalDays)}%`,
                      }}
                    />
                    <span
                      className="absolute -top-0.5 size-1.5 -translate-x-1/2 rounded-full bg-brand"
                      style={{
                        left: `${percentOf(chart.todayOffset, chart.totalDays)}%`,
                      }}
                    />
                  </div>
                ) : null}

                {edges.length > 0 ? (
                  <>
                    <GanttDependencies
                      edges={edges}
                      tasks={chart.tasks}
                      totalDays={chart.totalDays}
                      rowHeight={ROW_DESKTOP}
                      barCenter={BAR_CENTER_DESKTOP}
                      className="right-0 left-[11rem] hidden sm:block"
                    />
                    <GanttDependencies
                      edges={edges}
                      tasks={chart.tasks}
                      totalDays={chart.totalDays}
                      rowHeight={ROW_MOBILE}
                      barCenter={BAR_CENTER_MOBILE}
                      className="right-0 left-0 sm:hidden"
                    />
                  </>
                ) : null}
              </div>
            </div>
          </div>
        </TooltipProvider>
      )}

      {chart.tasks.length > 0 ? (
        <>
          <GanttLegend counts={counts} milestones={milestones} />
          <GanttTable tasks={chart.tasks} rangeLabel={chart.rangeLabel} />
        </>
      ) : null}
    </figure>
  )
}

export { GanttChart }
