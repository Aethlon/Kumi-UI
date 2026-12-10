import type * as React from "react"

export type TrendDirection = "up" | "down" | "flat"

export interface TrendCardProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Metric name. */
  label: string
  value: string | number
  unit?: string
  /** Direction of motion. Derived from `deltaPercent` when omitted. */
  direction?: TrendDirection
  /** Signed percent change over the period, e.g. 12.4 for +12.4%. */
  deltaPercent?: number
  /** Comparison label, e.g. "vs last week". */
  deltaLabel?: string
  /** When true, down is good (latency, churn). */
  invert?: boolean
  /** Period chip, e.g. "7D". */
  period?: string
  data?: number[]
  time?: string
  children?: React.ReactNode
}
