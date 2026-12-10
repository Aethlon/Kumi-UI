import type * as React from "react"

export interface LivenessMeterProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Meter label. Defaults to "Liveness". */
  label?: string
  /** Liveness percentage, 0-100 (clamped). */
  value: number
  /** Value at or above which the service counts as live. Defaults to 95. */
  threshold?: number
  /** Supporting description under the meter. */
  description?: string
  /** Footer content under the description. */
  children?: React.ReactNode
}
