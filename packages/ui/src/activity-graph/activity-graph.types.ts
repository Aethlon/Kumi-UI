import type * as React from "react"

export interface ActivityGraphPoint {
  label: string
  value: number
}

export interface ActivityGraphProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  title?: string
  /** Points or bare numbers (labelled "Day 1", "Day 2", ...). Defaults to a 14-point sample. */
  data?: Array<ActivityGraphPoint | number>
  unit?: string
  /** Filled area under the line. Default true. */
  showArea?: boolean
  onPointHover?: (point: ActivityGraphPoint, index: number) => void
  onPointSelect?: (point: ActivityGraphPoint, index: number) => void
  children?: React.ReactNode
}
