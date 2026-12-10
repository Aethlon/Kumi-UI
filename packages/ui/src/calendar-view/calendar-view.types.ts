import type * as React from "react"

export type CalendarViewEventTone = "brand" | "emerald" | "amber" | "rose" | "sky" | "violet"

export interface CalendarViewEvent {
  id: string
  /** ISO calendar date, `YYYY-MM-DD`. */
  date: string
  title: string
  time?: string
  tone?: CalendarViewEventTone
}

export interface CalendarViewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  events: CalendarViewEvent[]
  /** Visible month as `YYYY-MM`, `YYYY-MM-DD`, or a Date. */
  month?: string | Date
  defaultMonth?: string | Date
  onMonthChange?: (month: string) => void
  selectedDate?: string | null
  defaultSelectedDate?: string | null
  onSelectDate?: (date: string, events: CalendarViewEvent[]) => void
  label?: string
  today?: string | Date
  emptyMessage?: string
}
