import type * as React from "react"

export type EventKind = "created" | "updated" | "deleted" | "deploy" | "system" | "message"

/** One domain event in a stream. `detail` renders under the title. */
export interface StreamEvent {
  id: string
  time: string
  kind: EventKind
  title: React.ReactNode
  actor?: React.ReactNode
  detail?: React.ReactNode
}

export interface EventTableLabels {
  time?: string
  event?: string
  summary?: string
  actor?: string
}

export interface EventTableProps extends React.HTMLAttributes<HTMLDivElement> {
  events?: StreamEvent[]
  /** Reverse the given order (newest first) without parsing timestamps. */
  newestFirst?: boolean
  kindLabels?: Partial<Record<EventKind, string>>
  caption?: React.ReactNode
  labels?: EventTableLabels
  emptyMessage?: React.ReactNode
}
