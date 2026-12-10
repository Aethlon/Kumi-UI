import type * as React from "react"

export type AgendaTone = "sky" | "emerald" | "amber" | "rose" | "violet" | "cyan" | "orange" | "brand" | "muted"

export type AgendaItemStatus = "upcoming" | "live" | "done" | "needs-you"

export interface AgendaItem {
  id: string
  title: string
  /** Start time shown in dotmatrix, e.g. "09:00". */
  start?: string
  /** End time shown muted after the start, e.g. "09:45". */
  end?: string
  location?: string
  description?: string
  tone?: AgendaTone
  status?: AgendaItemStatus
  /** Extra dotmatrix telemetry, e.g. "#A013F". */
  meta?: string
}

export interface AgendaDay {
  id: string
  label: string
  dateLabel?: string
  items: AgendaItem[]
}

export interface AgendaViewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Grouped agenda days. Takes precedence over `items`. */
  days?: AgendaDay[]
  /** Flat items rendered under one day block labelled `todayLabel`. */
  items?: AgendaItem[]
  todayLabel?: string
  selectedId?: string
  onSelect?: (id: string, item: AgendaItem) => void
  emptyTitle?: string
  emptyDescription?: string
  children?: React.ReactNode
}
