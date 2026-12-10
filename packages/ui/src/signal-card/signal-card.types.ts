import type * as React from "react"

export type SignalStatus = "healthy" | "warning" | "critical" | "neutral"

export interface SignalCardProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Metric name, e.g. "Checkout latency". */
  label: string
  /** Current metric value, pre-formatted by the caller when a string. */
  value: string | number
  unit?: string
  /** Signed change vs the previous period, e.g. 12.4 for +12.4%. */
  delta?: number
  deltaSuffix?: string
  /** When true, a falling delta is good (e.g. latency, errors). */
  invertDelta?: boolean
  status?: SignalStatus
  /** Sparkline series. */
  data?: number[]
  time?: string
  children?: React.ReactNode
}
