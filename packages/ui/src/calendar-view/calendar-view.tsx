import * as React from "react"

import { ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { calendarViewVariants, type CalendarViewVariantProps } from "./calendar-view.variants"
import type { CalendarViewEvent, CalendarViewEventTone, CalendarViewProps } from "./calendar-view.types"

const TONE_DOT: Record<CalendarViewEventTone, string> = {
  brand: "bg-brand",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
  sky: "bg-rx-sky",
  violet: "bg-rx-violet",
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]

function pad(value: number) {
  return String(value).padStart(2, "0")
}

function toKey(date: Date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

function parseMonth(value: string | Date | undefined, fallback: Date) {
  if (!value) return new Date(fallback.getFullYear(), fallback.getMonth(), 1)
  if (value instanceof Date) return new Date(value.getFullYear(), value.getMonth(), 1)
  const match = /^(\d{4})-(\d{1,2})/.exec(value.trim())
  if (!match) return new Date(fallback.getFullYear(), fallback.getMonth(), 1)
  return new Date(Number(match[1]), Number(match[2]) - 1, 1)
}

function formatLong(key: string) {
  const [year, month, day] = key.split("-").map(Number)
  return `${day} ${MONTH_NAMES[(month ?? 1) - 1]} ${year}`
}

/* CalendarView: a month grid with event dots and a selectable day. */
function CalendarView({
  className,
  variant,
  size,
  events,
  month,
  defaultMonth,
  onMonthChange,
  selectedDate,
  defaultSelectedDate = null,
  onSelectDate,
  label = "Calendar",
  today,
  emptyMessage = "No events on this day.",
  ...props
}: CalendarViewProps & CalendarViewVariantProps) {
  const todayDate = React.useMemo(() => {
    if (!today) return new Date()
    if (today instanceof Date) return today
    const parsed = new Date(`${today}T00:00:00`)
    return Number.isNaN(parsed.getTime()) ? new Date() : parsed
  }, [today])
  const todayKey = toKey(todayDate)

  const [internalMonth, setInternalMonth] = React.useState<Date>(() => parseMonth(defaultMonth ?? month, todayDate))
  const visibleMonth = month !== undefined ? parseMonth(month, todayDate) : internalMonth
  const year = visibleMonth.getFullYear()
  const monthIndex = visibleMonth.getMonth()
  const monthLabel = `${MONTH_NAMES[monthIndex]} ${year}`

  const [internalSelected, setInternalSelected] = React.useState<string | null>(defaultSelectedDate)
  const activeDate = selectedDate !== undefined ? selectedDate : internalSelected

  const eventsByDate = React.useMemo(() => {
    const map = new Map<string, CalendarViewEvent[]>()
    for (const event of events) {
      const list = map.get(event.date) ?? []
      list.push(event)
      map.set(event.date, list)
    }
    return map
  }, [events])

  const selectedEvents = activeDate ? (eventsByDate.get(activeDate) ?? []) : []

  function shiftMonth(delta: number) {
    const next = new Date(year, monthIndex + delta, 1)
    if (month === undefined) setInternalMonth(next)
    onMonthChange?.(`${next.getFullYear()}-${pad(next.getMonth() + 1)}`)
  }

  function select(key: string) {
    if (selectedDate === undefined) setInternalSelected(key)
    onSelectDate?.(key, eventsByDate.get(key) ?? [])
  }

  const firstDay = new Date(year, monthIndex, 1).getDay()
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const cells: (string | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => toKey(new Date(year, monthIndex, i + 1))),
  ]

  return (
    <div data-slot="calendar-view" className={cn(calendarViewVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center justify-between gap-2 px-3 py-3">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="min-h-11 min-w-11"
          onClick={() => shiftMonth(-1)}
          aria-label="Previous month"
        >
          <ChevronLeftIcon aria-hidden />
        </Button>
        <h3 aria-live="polite" className="text-sm font-semibold text-foreground">
          {monthLabel}
        </h3>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="min-h-11 min-w-11"
          onClick={() => shiftMonth(1)}
          aria-label="Next month"
        >
          <ChevronRightIcon aria-hidden />
        </Button>
      </div>

      <div className="px-3" role="group" aria-label={label}>
        <div className="grid grid-cols-7" aria-hidden>
          {WEEKDAYS.map((day) => (
            <span key={day} className="pb-1 text-center font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
              {day}
            </span>
          ))}
        </div>
        <div
          key={monthLabel}
          className="grid grid-cols-7 gap-y-1 [animation:s02-fade-in_240ms_var(--ease-smooth)_both] motion-reduce:[animation:none]"
        >
          {cells.map((key, index) => {
            if (!key) return <span key={`blank-${index}`} aria-hidden className="aspect-square" />
            const dayEvents = eventsByDate.get(key) ?? []
            const selected = key === activeDate
            const isToday = key === todayKey
            const dayNumber = Number(key.slice(8, 10))
            return (
              <button
                key={key}
                type="button"
                onClick={() => select(key)}
                aria-pressed={selected}
                aria-current={isToday ? "date" : undefined}
                aria-label={`${formatLong(key)}${dayEvents.length ? `, ${dayEvents.length} ${dayEvents.length === 1 ? "event" : "events"}` : ""}`}
                data-date={key}
                className={cn(
                  "flex aspect-square min-h-11 w-full min-w-0 flex-col items-center justify-center gap-1 rounded-lg text-sm font-normal outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-muted focus-visible:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] motion-reduce:transform-none motion-reduce:transition-none",
                  selected ? "bg-brand text-brand-foreground hover:bg-brand" : "text-foreground",
                  isToday && !selected && "ring-1 ring-brand/60 ring-inset",
                )}
              >
                <span className="font-dotmatrix leading-none">{dayNumber}</span>
                <span className="flex h-1.5 items-center gap-0.5" aria-hidden>
                  {dayEvents.slice(0, 3).map((event) => (
                    <span
                      key={event.id}
                      data-slot="calendar-view-event-dot"
                      className={cn("size-1.5 rounded-full", selected ? "bg-brand-foreground" : TONE_DOT[event.tone ?? "brand"])}
                    />
                  ))}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div data-slot="calendar-view-events" aria-live="polite" className="mt-3 border-t border-border/35 px-4">
        {!activeDate ? (
          <p className="py-3 text-sm font-normal text-muted-foreground">Select a day to see its events.</p>
        ) : null}
        <div
          data-open={activeDate ? true : undefined}
          style={{ gridTemplateRows: activeDate ? "1fr" : "0fr" }}
          className="grid opacity-100 transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
        >
          <div className="min-h-0 overflow-hidden">
            {activeDate ? (
              <div
                key={activeDate}
                className="py-3 [animation:s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:[animation:none]"
              >
                <p className="text-sm font-semibold text-foreground">{formatLong(activeDate)}</p>
                {selectedEvents.length === 0 ? (
                  <p className="mt-1 text-sm font-normal text-muted-foreground">{emptyMessage}</p>
                ) : (
                  <ul className="mt-2 grid gap-1.5">
                    {selectedEvents.map((event) => (
                      <li key={event.id} className="flex items-baseline gap-2 text-sm font-normal text-foreground">
                        <span aria-hidden className={cn("size-1.5 shrink-0 translate-y-[-1px] rounded-full", TONE_DOT[event.tone ?? "brand"])} />
                        <span className="min-w-0">{event.title}</span>
                        {event.time ? <span className="font-dotmatrix text-xs text-muted-foreground">{event.time}</span> : null}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}

export { CalendarView }
