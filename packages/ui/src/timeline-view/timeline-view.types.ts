import type * as React from "react"

export type TimelineViewEventStatus = "complete" | "active" | "pending" | "failed"

export interface TimelineViewEvent {
  id: string
  title: string
  time?: string
  description?: string
  status?: TimelineViewEventStatus
  meta?: string
}

export interface TimelineViewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  events: TimelineViewEvent[]
  title?: string
  label?: string
  selectedId?: string | null
  defaultSelectedId?: string | null
  onEventSelect?: (event: TimelineViewEvent) => void
  emptyMessage?: string
}
