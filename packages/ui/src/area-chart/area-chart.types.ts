import type * as React from "react"

export interface AreaChartDatum {
  label: string
  value: number
  /** CSS color for this point, e.g. "var(--chart-2)". Falls back to the chart palette. */
  color?: string
}

export interface AreaChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  data: AreaChartDatum[]
  title?: string
  ariaLabel?: string
  showLegend?: boolean
  formatValue?: (value: number) => string
  children?: React.ReactNode
}
