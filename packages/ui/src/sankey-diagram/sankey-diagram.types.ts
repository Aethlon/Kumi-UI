import type * as React from "react"

export interface SankeyLink {
  source: string
  target: string
  value: number
  /** CSS color for this flow, e.g. "var(--chart-2)". Falls back to the source color. */
  color?: string
}

export interface SankeyDiagramProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  links: SankeyLink[]
  title?: string
  ariaLabel?: string
  showLegend?: boolean
  formatValue?: (value: number) => string
  children?: React.ReactNode
}
