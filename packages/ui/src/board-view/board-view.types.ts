import type * as React from "react"

export type BoardTone = "sky" | "emerald" | "amber" | "rose" | "violet" | "cyan" | "orange" | "brand" | "muted"

export type BoardPriority = "low" | "normal" | "high" | "urgent"

export interface BoardCard {
  id: string
  title: string
  description?: string
  labels?: string[]
  /** Dotmatrix telemetry, e.g. "#B204" or "2.5h". */
  meta?: string
  /** Due label in dotmatrix, e.g. "FRI 12". */
  due?: string
  priority?: BoardPriority
  /** Assignee initials, e.g. "JK". */
  assignee?: string
}

export interface BoardColumn {
  id: string
  title: string
  tone?: BoardTone
  cards: BoardCard[]
}

export interface BoardViewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  columns?: BoardColumn[]
  selectedId?: string
  onSelect?: (id: string, card: BoardCard, column: BoardColumn) => void
  emptyTitle?: string
  emptyDescription?: string
  emptyColumnLabel?: string
  children?: React.ReactNode
}
