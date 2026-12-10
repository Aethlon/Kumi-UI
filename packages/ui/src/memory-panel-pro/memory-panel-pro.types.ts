import type * as React from "react"

import type { MemoryType } from "../memory-card/memory-card"

export interface MemoryPanelProItem {
  id: string
  text: string
  type?: MemoryType
  source?: string
  updated?: string
  /** 0-100 recall importance, shown as a printed dot-matrix readout. */
  importance?: number
  tags?: string[]
}

export interface MemoryPanelProProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: MemoryPanelProItem[]
  title?: string
  searchPlaceholder?: string
  defaultQuery?: string
  onForget?: (item: MemoryPanelProItem) => void
  onUndo?: (item: MemoryPanelProItem) => void
  onEdit?: (item: MemoryPanelProItem) => void
  onSelect?: (item: MemoryPanelProItem) => void
}
