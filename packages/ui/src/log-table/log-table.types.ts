import type * as React from "react"

export type LogLevel = "trace" | "debug" | "info" | "warn" | "error"

/** One runtime log line. `time` renders in dotmatrix; `message` wraps. */
export interface LogEntry {
  id: string
  time: string
  level: LogLevel
  message: React.ReactNode
  source?: React.ReactNode
}

export interface LogTableLabels {
  time?: string
  level?: string
  source?: string
  message?: string
}

export interface LogTableProps extends React.HTMLAttributes<HTMLDivElement> {
  entries?: LogEntry[]
  /** Display names per level (defaults to the level name). */
  levelLabels?: Partial<Record<LogLevel, string>>
  caption?: React.ReactNode
  labels?: LogTableLabels
  emptyMessage?: React.ReactNode
}
