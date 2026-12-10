import type * as React from "react"

export interface HeatmapChartRow {
  label: string
  values: number[]
  /** CSS color for this row, e.g. "var(--chart-2)". Intensity comes from opacity. */
  color?: string
}

export interface HeatmapChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  rows: HeatmapChartRow[]
  /** Column headings. Defaults to C1, C2, … up to the widest row. */
  columns?: string[]
  title?: string
  ariaLabel?: string
  showLegend?: boolean
  formatValue?: (value: number) => string
  children?: React.ReactNode
}
