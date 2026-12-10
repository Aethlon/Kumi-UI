import type * as React from "react"

export interface PageFooterProps extends React.HTMLAttributes<HTMLElement> {
  /** Primary summary line, e.g. "12 of 48 runs shown". */
  summary?: React.ReactNode
  /** Dotmatrix telemetry line (updated time, totals). */
  meta?: React.ReactNode
  /** Trailing actions (save, continue, export). */
  actions?: React.ReactNode
  /** Secondary slot: pagination, prev/next, or legal links. */
  children?: React.ReactNode
}
