import type * as React from "react"

export interface InsightPanelItem {
  id: string
  title: string
  description?: string
  /** Filter category; items without one only appear under "all". */
  category?: string
  /** Model confidence, 0-100. */
  confidence?: number
  time?: string
  source?: string
}

export interface InsightPanelProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSelect"> {
  title?: string
  subtitle?: string
  items: InsightPanelItem[]
  /** Controlled category filter ("all" or a category). */
  filter?: string
  defaultFilter?: string
  onFilterChange?: (filter: string) => void
  selectedId?: string
  onSelect?: (item: InsightPanelItem) => void
  emptyLabel?: string
}
