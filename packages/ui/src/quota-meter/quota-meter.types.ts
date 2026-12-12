import type * as React from "react"

/** Fill tone derived from the used/limit ratio. */
export type QuotaMeterTone = "healthy" | "warning" | "critical"

export interface QuotaMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Meter title shown at the start of the header row. Defaults to `"Quota"`. */
  label?: string
  /** Units already consumed. Values beyond `limit` clamp the meter fill. */
  used: number
  /** Total units available in the quota. */
  limit: number
  /** Unit name appended to counts, e.g. `"tokens"`. */
  unit?: string
  /** Segment cells in the single-row bar. Defaults to 48. */
  segments?: number
}
