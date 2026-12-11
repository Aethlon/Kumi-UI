import * as React from "react"

import { Button } from "../button/button"
import { ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface CalendarEvent {
  /** ISO date: yyyy-mm-dd */
  date: string
  title: string
  time?: string
}

const WEEKDAYS = ["MO", "TU", "WE", "TH", "FR", "SA", "SU"]

function sameDay(a: Date, iso: string) {
  const [y, m, d] = iso.split("-").map(Number)
  return a.getFullYear() === y && a.getMonth() === m - 1 && a.getDate() === d
}

function EventCalendar({
  events = [],
  defaultMonth,
  className,
}: {
  events?: CalendarEvent[]
  defaultMonth?: Date
  className?: string
}) {
  const today = new Date()
  const [cursor, setCursor] = React.useState(() => {
    const base = defaultMonth ?? today
    return new Date(base.getFullYear(), base.getMonth(), 1)
  })
  const [selected, setSelected] = React.useState<Date>(today)

  const year = cursor.getFullYear()
  const month = cursor.getMonth()
  const firstDay = new Date(year, month, 1)
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const leadBlanks = (firstDay.getDay() + 6) % 7
  const monthLabel = firstDay.toLocaleDateString("en-GB", { month: "long", year: "numeric" })

  const monthEvents = events.filter((event) => {
    const [y, m] = event.date.split("-").map(Number)
    return y === year && m === month + 1
  })
  const dayEvents = monthEvents.filter((event) => sameDay(selected, event.date))
  const shownEvents = dayEvents.length > 0 ? dayEvents : monthEvents

  function shift(delta: number) {
    setCursor((current) => new Date(current.getFullYear(), current.getMonth() + delta, 1))
  }

  const selectedIso = `${selected.getFullYear()}-${String(selected.getMonth() + 1).padStart(2, "0")}-${String(selected.getDate()).padStart(2, "0")}`
  const navButtonClass =
    "min-h-11 min-w-11 transition-[color,background-color,transform] duration-200 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none"

  return (
    <div data-slot="event-calendar" data-selected={selectedIso} className={cn("flex w-full min-w-0 max-w-xl flex-col gap-3", className)}>
      <div className="flex items-center gap-2">
        <p className="text-sm font-normal text-foreground">{monthLabel}</p>
        <div className="ml-auto flex gap-1">
          <Button variant="ghost" size="icon-xs" className={navButtonClass} aria-label="Previous month" onClick={() => shift(-1)}>
            <ChevronLeftIcon />
          </Button>
          <Button variant="ghost" size="icon-sm" className={cn(navButtonClass, "px-3")} onClick={() => { setCursor(new Date(today.getFullYear(), today.getMonth(), 1)); setSelected(today) }}>
            Today
          </Button>
          <Button variant="ghost" size="icon-xs" className={navButtonClass} aria-label="Next month" onClick={() => shift(1)}>
            <ChevronRightIcon />
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((day) => (
          <span key={day} className="pb-1 text-center font-dotmatrix text-[0.6rem] text-muted-foreground">
            {day}
          </span>
        ))}
        {Array.from({ length: leadBlanks }).map((_, index) => (
          <span key={`blank-${index}`} aria-hidden />
        ))}
        {Array.from({ length: daysInMonth }, (_, index) => index + 1).map((day) => {
          const date = new Date(year, month, day)
          const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
          const dayEventsCount = events.filter((event) => event.date === iso).length
          const isToday = sameDay(date, `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`)
          const isSelected = sameDay(date, `${selected.getFullYear()}-${String(selected.getMonth() + 1).padStart(2, "0")}-${String(selected.getDate()).padStart(2, "0")}`)
          return (
            <button
              key={day}
              type="button"
              aria-label={`${day} ${monthLabel}${dayEventsCount ? `, ${dayEventsCount} events` : ""}`}
              aria-pressed={isSelected}
              aria-current={isToday ? "date" : undefined}
              onClick={() => setSelected(date)}
              className={cn(
                "relative flex h-11 min-h-11 flex-col items-center justify-center gap-1 rounded-lg text-sm outline-none transition-[color,background-color,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none",
                isSelected ? "bg-muted font-normal text-foreground" : "font-normal text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                isToday && !isSelected && "text-brand",
              )}
            >
              <span className="font-dotmatrix text-xs">{day}</span>
              {dayEventsCount > 0 ? (
                <span className="flex gap-1" aria-hidden>
                  {Array.from({ length: Math.min(3, dayEventsCount) }).map((_, dot) => (
                    <span key={dot} className="size-1 rounded-full bg-brand" />
                  ))}
                </span>
              ) : (
                <span className="h-1" aria-hidden />
              )}
            </button>
          )
        })}
      </div>
      <ul key={selectedIso} className="s02-list-in grid gap-1.5" aria-live="polite">
        {shownEvents.map((event) => (
          <li
            key={`${event.date}-${event.time ?? ""}-${event.title}`}
            className="flex min-w-0 items-center gap-3 rounded-xl bg-muted/40 px-3 py-2 text-sm transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
          >
            <span className="font-dotmatrix text-xs text-brand">
              {event.date.slice(8)} {event.time ?? ""}
            </span>
            <span className="min-w-0 flex-1 truncate font-normal text-foreground">{event.title}</span>
          </li>
        ))}
        {shownEvents.length === 0 ? (
          <li className="rounded-xl bg-muted/40 px-3 py-4 text-center text-sm font-normal text-muted-foreground">
            Nothing scheduled.
          </li>
        ) : null}
      </ul>
    </div>
  )
}

export { EventCalendar }
export type { CalendarEvent }
