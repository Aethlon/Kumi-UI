import type * as React from "react"

export interface AnomalyPoint {
  label: string
  value: number
  /** Flagged as anomalous: ringed rose point with a note in the readout. */
  anomaly?: boolean
  /** Why this point was flagged, shown when the point is active. */
  note?: string
}

export interface AnomalyChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: AnomalyPoint[]
  title?: string
  unit?: string
  emptyLabel?: string
}
