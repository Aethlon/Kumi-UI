import type * as React from "react"

export type LogStreamLevel = "debug" | "info" | "success" | "warn" | "error"

export interface LogStreamLine {
  id: string
  time: string
  level: LogStreamLevel
  text: string
}

export interface LogStreamProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClear"> {
  lines: LogStreamLine[]
  title?: string
  /** Controlled pause state. Pausing stops auto-scroll and the live region. */
  paused?: boolean
  /** Initial pause state when uncontrolled. */
  defaultPaused?: boolean
  onPausedChange?: (paused: boolean) => void
  /** Renders the Clear button when provided. */
  onClear?: () => void
  emptyText?: string
}
