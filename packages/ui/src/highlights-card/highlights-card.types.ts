import type * as React from "react"

export interface HighlightStat {
  /** Stable row id. */
  id: string
  /** Metric label above the value. */
  label: string
  /** Headline value; numbers are locale-grouped, strings render as given. */
  value: number | string
  /** Unit suffix beside the value, e.g. `"%"` or `"ms"`. */
  unit?: string
  /** Delta text shown in a badge, e.g. `"+12%"`. */
  delta?: string
  /** Direction paired with `delta`; picks the trend icon. */
  deltaDirection?: "up" | "down" | "flat"
  /** Optional point series rendered as a sparkline under the value. */
  spark?: number[]
}

export interface HighlightsCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Highlight stats in display order. */
  stats: HighlightStat[]
  /** Panel heading. Defaults to "Highlights". */
  heading?: string
  /** Supporting line under the heading. */
  description?: string
  /** Message shown when `stats` is empty. */
  emptyMessage?: string
}
