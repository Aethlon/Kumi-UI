import type * as React from "react"

export type AvailabilitySegmentState = "ok" | "failed" | "degraded" | "nodata"

export interface AvailabilityGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Top-left label. Defaults to `"Availability"`. */
  label?: string
  /** Headline uptime percentage, e.g. `99.8` renders as `99.80%`. */
  uptime: number
  /** Top-right scope text. Defaults to `"health checks"`. */
  scopeLabel?: string
  /** One segment per check, oldest first. Empty renders a "No checks in this range" state. */
  segments: AvailabilitySegmentState[]
  /**
   * Caption failed-check count. Defaults to the number of `failed` plus
   * `degraded` segments.
   */
  failedCount?: number
  /** Range length in minutes for the axis and tooltip offsets. Defaults to `60`. */
  windowMinutes?: number
  /** Formats the headline value. Defaults to two decimal places. */
  formatValue?: (value: number) => string
}
