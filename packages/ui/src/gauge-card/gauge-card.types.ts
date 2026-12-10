import type * as React from "react"

export interface GaugeCardMetaRow {
  /** Row name, e.g. `"P95 latency"`. */
  label: string
  /** Row value, rendered in the dotmatrix face, e.g. `"182ms"`. */
  value: string
}

export interface GaugeCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Metric name shown in the header and as the gauge's accessible name. */
  label: string
  /** Raw value between `min` and `max`; the arc shows its percentage. */
  value: number
  /** Range minimum. Default `0`. */
  min?: number
  /** Range maximum. Default `100`. */
  max?: number
  /** Unit appended to the raw header value, e.g. `"ms"`. */
  unit?: string
  /** Hairline-separated label/value rows under the gauge. */
  rows?: GaugeCardMetaRow[]
  /** Extra content under the meta rows. */
  footer?: React.ReactNode
}
