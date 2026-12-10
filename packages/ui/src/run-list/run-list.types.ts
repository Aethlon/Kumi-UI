import type * as React from "react"

import type { WorkerStatusValue } from "../worker-status/worker-status.variants"

export type { WorkerStatusValue }

export interface RunListItem {
  id: string
  title: string
  status: WorkerStatusValue
  /** Extra dotmatrix meta, e.g. branch or trigger. */
  meta?: string
  /** Dotmatrix start time shown at the trailing edge, e.g. "08:42". */
  startedAt?: string
  duration?: string
  tokens?: number
}

export interface RunListProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  title?: string
  subtitle?: string
  runs: RunListItem[]
  selectedId?: string
  defaultSelectedId?: string
  onSelect?: (run: RunListItem) => void
  /** Shows All/Running/Done/Failed filter chips above the rows. */
  filterable?: boolean
  emptyTitle?: string
}
