import type * as React from "react"

export type StatusStripStatus =
  | "operational"
  | "degraded"
  | "outage"
  | "maintenance"
  | "paused"
  | "unknown"

export interface StatusStripDay {
  date?: string | Date
  status: StatusStripStatus
  /** Incident count for the day; shown in the readout when present. */
  incidents?: number
  label?: string
}

export interface StatusStripProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** Service/heading shown above the strip. Default "Status". */
  title?: string
  days?: StatusStripDay[]
  endDate?: string | Date
  showLegend?: boolean
  onDayHover?: (day: StatusStripDay, index: number) => void
  onDaySelect?: (day: StatusStripDay, index: number) => void
  children?: React.ReactNode
}
