import type * as React from "react"

export interface CalloutStat {
  /** Stable cell id. */
  id: string
  /** Caption above the big number. */
  label: string
  /** Headline value; numbers are locale-grouped, strings render as given. */
  value: number | string
  /** Unit suffix beside the value, e.g. `"days"` or `"%"`. */
  unit?: string
  /** Delta text shown in a badge, e.g. `"+8.2%"`. */
  delta?: string
  /** Direction paired with `delta`; picks the trend icon. */
  deltaDirection?: "up" | "down" | "flat"
  /** Caption under the value (comparison basis, window). */
  caption?: string
}

export interface CalloutStatsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Callout numbers in display order. */
  stats: CalloutStat[]
  /** Accessible summary for the row, e.g. "Quarterly headline numbers". */
  ariaLabel?: string
}
