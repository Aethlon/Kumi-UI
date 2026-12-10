import type * as React from "react"

export interface DonutChartDatum {
  label: string
  value: number
  /** CSS color for this slice, e.g. "var(--chart-2)". Falls back to the chart palette. */
  color?: string
}

export interface DonutChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  data: DonutChartDatum[]
  title?: string
  ariaLabel?: string
  showLegend?: boolean
  formatValue?: (value: number) => string
  /** Caption under the centre value when nothing is highlighted. */
  centerLabel?: string
  children?: React.ReactNode
}
