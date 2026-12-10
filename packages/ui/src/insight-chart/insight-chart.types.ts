import type * as React from "react"

export interface InsightPoint {
  label: string
  value: number
  /** Insight note shown with an amber diamond marker above the bar. */
  insight?: string
  /** Pre-highlighted bar (full brand, others muted) before any hover. */
  highlight?: boolean
}

export interface InsightChartProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  data: InsightPoint[]
  title?: string
  unit?: string
  emptyLabel?: string
}
