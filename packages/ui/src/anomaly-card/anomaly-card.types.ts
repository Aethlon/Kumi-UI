import type * as React from "react"

export type AnomalyTone = "info" | "warning" | "critical"

export interface AnomalyCardProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string
  description?: React.ReactNode
  /** Banner tone. */
  tone?: AnomalyTone
  /** Label for the observed-value cell. */
  metricLabel?: string
  observed?: string | number
  expected?: string | number
  /** Signed deviation vs expected, e.g. 38.2 for +38.2%. */
  deviationPercent?: number
  deviationSuffix?: string
  data?: number[]
  time?: string
  acknowledged?: boolean
  onAcknowledge?: () => void
  children?: React.ReactNode
}
