import type * as React from "react"

export interface WorkerPoolProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Header label. Defaults to `"Workers busy"`. */
  label?: string
  /** Current busy workers (headline numerator). Clamped to `total` for display. */
  busy: number
  /** Pool size. Series values clamp to this ceiling. */
  total: number
  /** Busy workers per period, oldest first. Empty renders nothing. */
  series: number[]
  /** Periods at `total` shown in the caption. Derived from `series` when omitted. */
  fullPeriods?: number
  /** Window the series spans, in minutes. Drives the axis and tooltip ages. Defaults to 60. */
  windowMinutes?: number
  /** Formats worker counts in the headline, tooltip and aria-label. */
  formatValue?: (n: number) => string
}
