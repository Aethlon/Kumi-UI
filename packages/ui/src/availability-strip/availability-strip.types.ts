import type * as React from "react"

export type AvailabilityStripStatus = "available" | "degraded" | "unavailable" | "unknown"

export interface AvailabilityStripDay {
  date?: string | Date
  /** Availability percentage 0-100. Status is derived from it when omitted. */
  availability?: number
  status?: AvailabilityStripStatus
  label?: string
}

export interface AvailabilityStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  title?: string
  /** One entry per day, oldest first. Defaults to a deterministic 90-day sample. */
  days?: AvailabilityStripDay[]
  endDate?: string | Date
  /** Threshold (%) at or above which a day counts as available. Default 99.9. */
  availableThreshold?: number
  showLegend?: boolean
  onDayHover?: (day: AvailabilityStripDay, index: number) => void
  onDaySelect?: (day: AvailabilityStripDay, index: number) => void
  children?: React.ReactNode
}
