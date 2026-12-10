import type * as React from "react"

export interface BubbleChartDatum {
  label: string
  x: number
  y: number
  /** Bubble magnitude; radius scales with the square root of size. */
  size: number
  /** CSS color for this point, e.g. "var(--chart-2)". Falls back to the chart palette. */
  color?: string
}

export interface BubbleChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  data: BubbleChartDatum[]
  title?: string
  ariaLabel?: string
  showLegend?: boolean
  formatValue?: (value: number) => string
  children?: React.ReactNode
}
