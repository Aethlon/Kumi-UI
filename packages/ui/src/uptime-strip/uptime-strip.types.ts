import type * as React from "react"

export type UptimeStripStatus = "up" | "degraded" | "down" | "maintenance" | "unknown"

export interface UptimeStripDay {
  /** Day date; string or Date. Falls back to position relative to endDate. */
  date?: string | Date
  status: UptimeStripStatus
  /** Uptime percentage for the day, e.g. 99.98. */
  uptime?: number
  /** Extra label woven into the cell title, e.g. an incident id. */
  label?: string
}

export interface UptimeStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Heading shown above the strip. Default "Uptime". */
  title?: string
  /** Optional service name shown beside the heading. */
  service?: string
  /** One entry per day, oldest first. Defaults to a deterministic 90-day sample. */
  days?: UptimeStripDay[]
  /** Anchor for generated dates. Defaults to today. */
  endDate?: string | Date
  /** Show the status legend. Default true. */
  showLegend?: boolean
  /** Fired on hover/focus of a day cell. */
  onDayHover?: (day: UptimeStripDay, index: number) => void
  /** Fired when a day cell is activated. */
  onDaySelect?: (day: UptimeStripDay, index: number) => void
  children?: React.ReactNode
}
