import type * as React from "react"

export interface SummaryCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Card title. Defaults to "Summary". */
  title?: React.ReactNode
  /** One-sentence TL;DR. */
  summary: React.ReactNode
  /** Supporting bullets; collapsible past `collapsedCount`. */
  bullets?: React.ReactNode[]
  /** Bullets visible while collapsed. Defaults to 2. */
  collapsedCount?: number
  /** Start expanded. Defaults to false. */
  defaultExpanded?: boolean
  /** Dotmatrix meta line, e.g. source + coverage + timestamp. */
  meta?: React.ReactNode
  /** Label for the expand button. */
  expandLabel?: React.ReactNode
  /** Label for the collapse button. */
  collapseLabel?: React.ReactNode
  /** Fired when the bullet list is expanded/collapsed. */
  onExpandedChange?: (expanded: boolean) => void
}
