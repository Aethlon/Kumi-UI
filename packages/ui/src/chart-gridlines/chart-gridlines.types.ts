import type * as React from "react"

export type ChartGridlinesOrientation = "horizontal" | "vertical" | "both"

export interface ChartGridlinesProps extends Omit<React.SVGAttributes<SVGSVGElement>, "children"> {
  orientation?: ChartGridlinesOrientation
  /** Number of lines per direction, evenly inset. Default 4. */
  count?: number
  /** Optional value labels for horizontal lines, drawn at the right edge. */
  labels?: string[]
  /** SVG viewBox width. Default 400. */
  viewWidth?: number
  /** SVG viewBox height. Default 200. */
  viewHeight?: number
  children?: React.ReactNode
}
