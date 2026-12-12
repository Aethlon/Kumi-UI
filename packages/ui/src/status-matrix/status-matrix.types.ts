import type * as React from "react"

export type StatusCellState = "ok" | "degraded" | "down" | "nodata"

export interface StatusMatrixRow {
  /** Stable row identity. */
  id: string
  /** Service name shown at the left of the row. */
  name: string
  /** Uptime readout shown at the right of the row, e.g. `"99.9%"`. */
  uptime: string
  /** One cell per period, oldest first. */
  cells: StatusCellState[]
}

export interface StatusMatrixProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Service rows to render. Empty renders a "No services to show" state. */
  rows: StatusMatrixRow[]
  /** Header title above the rows. */
  title?: string
  /** Legend row under the matrix. Defaults to `true`. */
  showLegend?: boolean
}
