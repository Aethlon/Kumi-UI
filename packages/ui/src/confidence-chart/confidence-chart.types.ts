import type * as React from "react"

export interface ConfidencePoint {
  label: string
  /** Central estimate drawn as the solid mean line. */
  mean: number
  /** Lower bound of the confidence band. */
  lower: number
  /** Upper bound of the confidence band. */
  upper: number
}

export interface ConfidenceChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: ConfidencePoint[]
  title?: string
  unit?: string
  emptyLabel?: string
}
