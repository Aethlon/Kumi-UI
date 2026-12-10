import type * as React from "react"

export type FindingsPanelSeverity = "info" | "warning" | "critical"

/** `"all"` or a severity, used by the filter chips. */
export type FindingsPanelFilter = "all" | FindingsPanelSeverity

export interface FindingsPanelItem {
  id: string
  title: string
  description?: string
  severity?: FindingsPanelSeverity
  time?: string
  source?: string
  evidenceHref?: string
}

export interface FindingsPanelProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title?: string
  subtitle?: string
  findings: FindingsPanelItem[]
  /** Controlled severity filter. */
  filter?: FindingsPanelFilter
  defaultFilter?: FindingsPanelFilter
  onFilterChange?: (filter: FindingsPanelFilter) => void
  /** Initially acknowledged finding ids (uncontrolled acknowledgement). */
  defaultAcknowledgedIds?: string[]
  onAcknowledge?: (id: string, acknowledged: boolean) => void
  emptyLabel?: string
  filteredEmptyLabel?: string
}
