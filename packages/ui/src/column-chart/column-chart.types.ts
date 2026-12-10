import type * as React from "react"

export interface ColumnChartDatum {
  label: string
  value: number
  /** CSS color for this bar, e.g. "var(--chart-2)". Falls back to the chart palette. */
  color?: string
}

export interface ColumnChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  data: ColumnChartDatum[]
  title?: string
  ariaLabel?: string
  showLegend?: boolean
  formatValue?: (value: number) => string
  children?: React.ReactNode
}
