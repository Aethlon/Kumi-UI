import type * as React from "react"

export type RequestRateDeltaDirection = "up" | "down"

export interface RequestRateDelta {
  /** Caption text, e.g. `"21% vs last hour average"`. */
  text: string
  /** Arrow shown before the caption. Omit for a plain caption. */
  direction?: RequestRateDeltaDirection
}

export interface RequestRateProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Top-left metric label. Defaults to `"Requests"`. */
  label?: string
  /** Headline number, formatted with `formatValue`. */
  value: number
  /** Smaller muted unit beside the headline, e.g. `"per minute"`. */
  unit?: string
  /** Comparison caption under the headline, e.g. a down arrow with `"21% vs last hour average"`. */
  delta?: RequestRateDelta
  /** Per-period counts for the bars, oldest first. */
  points: number[]
  /** Minutes covered by `points`; drives the axis labels and tooltip relative times. Defaults to 60. */
  windowMinutes?: number
  /** Top-right muted range label. Defaults to `"last hour"`. */
  rangeLabel?: string
  /** Headline and tooltip number formatting. Defaults to `Intl.NumberFormat("en-US")`. */
  formatValue?: (n: number) => string
}
