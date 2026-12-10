import type * as React from "react"

export type LogRowLevel = "debug" | "info" | "success" | "warn" | "error"

export interface LogRowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Dotmatrix timestamp shown before the level. */
  time?: string
  /** Severity shown as a coloured dot plus uppercase label. */
  level?: LogRowLevel
  /** Line text. children overrides it when both are given. */
  message?: string
  /** Case-insensitive substring highlighted inside a string message. */
  highlight?: string
  /** Wrap long messages instead of truncating them (mobile-safe). */
  wrap?: boolean
  children?: React.ReactNode
}
