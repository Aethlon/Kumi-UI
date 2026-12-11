import type * as React from "react"

export interface SloCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Internal objective name. */
  name?: string
  /** SLI description, e.g. "SUCCESSFUL REQUESTS / TOTAL". */
  sliLabel?: string
  /** Internal objective in percent — not a customer contract. */
  target?: number
  /** Measured SLI over the window, in percent. */
  actual: number
  windowLabel?: string
  /** Error budget still remaining, percent. Shown when provided. */
  errorBudgetRemaining?: number
}
