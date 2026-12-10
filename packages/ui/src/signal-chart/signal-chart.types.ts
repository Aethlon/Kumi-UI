import type * as React from "react"

export interface SignalPoint {
  label: string
  value: number
}

export interface SignalChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: SignalPoint[]
  /** Dashed threshold line; points strictly above it are flagged. */
  threshold: number
  thresholdLabel?: string
  title?: string
  unit?: string
  emptyLabel?: string
}
