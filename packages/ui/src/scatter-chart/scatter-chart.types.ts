import type * as React from "react"

export interface ScatterChartDatum {
  label: string
  x: number
  y: number
  /** CSS color for this point, e.g. "var(--chart-2)". Falls back to the chart palette. */
  color?: string
}

export interface ScatterChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  data: ScatterChartDatum[]
  title?: string
  ariaLabel?: string
  showLegend?: boolean
  formatValue?: (value: number) => string
  children?: React.ReactNode
}
