import type * as React from "react"

export interface MemoryListItem {
  id: string
  text: string
  kind?: string
  /** 0-100 recall importance. Rendered as a bar plus a printed value. */
  importance: number
  source?: string
  updated?: string
  /** Epoch ms used by the "recent" sort when present. */
  timestamp?: number
}

export interface MemoryListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: MemoryListItem[]
  title?: string
  defaultSelectedId?: string
  selectedId?: string
  onSelect?: (item: MemoryListItem) => void
}
