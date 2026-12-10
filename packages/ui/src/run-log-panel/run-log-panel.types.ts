import type * as React from "react"

export type RunLogLevel = "info" | "success" | "warn" | "error" | "debug"

export interface RunLogLine {
  id?: string
  time: string
  level: RunLogLevel
  message: string
  source?: string
}

export type RunLogFilter = "all" | RunLogLevel

export interface RunLogPanelProps extends React.HTMLAttributes<HTMLElement> {
  lines?: RunLogLine[]
  title?: string
  subtitle?: string
  initialFilter?: RunLogFilter
  /** Hide the filter chip row (e.g. in a dense embed). */
  filterable?: boolean
}
