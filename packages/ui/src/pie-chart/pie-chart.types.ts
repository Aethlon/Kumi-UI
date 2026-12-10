import type * as React from "react"

export interface PieChartDatum {
  label: string
  value: number
  /** CSS color for this slice, e.g. "var(--chart-2)". Falls back to the chart palette. */
  color?: string
}

export interface PieChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  data: PieChartDatum[]
  title?: string
  ariaLabel?: string
  showLegend?: boolean
  formatValue?: (value: number) => string
  children?: React.ReactNode
}
