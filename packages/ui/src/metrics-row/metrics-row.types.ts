import type * as React from "react"

export type MetricsRowStatus = "pass" | "warn" | "fail" | "neutral"

export interface MetricsRowItem {
  /** Stable key for the row. */
  id: string
  /** Row label. */
  label: string
  /** Row value; numbers are locale-grouped. */
  value: number | string
  /** Unit suffix beside the value. */
  unit?: string
  /** Decimal places for numeric values. */
  decimals?: number
  /** Signed delta next to the value. */
  delta?: number
  /** Status dot colour + text (never colour alone). */
  status?: MetricsRowStatus
  /** Optional supporting copy under the label. */
  detail?: string
}

export interface MetricsRowProps extends React.HTMLAttributes<HTMLUListElement> {
  /** Rows rendered with hairline dividers. */
  metrics?: MetricsRowItem[]
  /** Empty-state copy when there are no rows. */
  emptyLabel?: string
}
