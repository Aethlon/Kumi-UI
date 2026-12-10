import type * as React from "react"

export interface InsightListItem {
  id: string
  title: string
  description?: string
  category?: string
  /** Model confidence, 0-100. Drives the status dot. */
  confidence?: number
  time?: string
  source?: string
}

export interface InsightListProps
  extends Omit<React.HTMLAttributes<HTMLUListElement>, "onSelect"> {
  items: InsightListItem[]
  selectedId?: string
  onSelect?: (item: InsightListItem) => void
  emptyLabel?: string
  /** Accessible name for the list. */
  ariaLabel?: string
}
