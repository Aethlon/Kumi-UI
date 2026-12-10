import type * as React from "react"

export interface RadarChartDatum {
  label: string
  value: number
  /** CSS color for this vertex, e.g. "var(--chart-2)". Falls back to the chart palette. */
  color?: string
}

export interface RadarChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  data: RadarChartDatum[]
  title?: string
  ariaLabel?: string
  showLegend?: boolean
  formatValue?: (value: number) => string
  /** Scale maximum. Defaults to a nice ceiling of the largest value. */
  max?: number
  children?: React.ReactNode
}
