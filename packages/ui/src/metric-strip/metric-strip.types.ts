import type * as React from "react"

export interface MetricStripItem {
  /** Stable key for the cell. */
  id: string
  /** Caption above the value. */
  label: string
  /** Cell value; numbers are locale-grouped. */
  value: number | string
  /** Unit suffix beside the value. */
  unit?: string
  /** Decimal places for numeric values. */
  decimals?: number
  /** Signed delta printed under the value. */
  delta?: number
}

export interface MetricStripProps extends React.HTMLAttributes<HTMLDListElement> {
  /** Metrics rendered as divided cells. */
  metrics?: MetricStripItem[]
  /** Empty-state copy when there are no metrics. */
  emptyLabel?: string
}
