import type * as React from "react"

export type TrendPanelDirection = "up" | "down" | "flat"

/** `delta-desc` largest rise first, `delta-asc` largest fall first. */
export type TrendPanelSort = "delta-desc" | "delta-asc" | "label"

export interface TrendPanelItem {
  id: string
  label: string
  value: string | number
  unit?: string
  direction: TrendPanelDirection
  deltaPercent: number
  /** When true, down is good. */
  invert?: boolean
  data?: number[]
}

export interface TrendPanelProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSelect"> {
  title?: string
  subtitle?: string
  trends: TrendPanelItem[]
  /** Controlled sort mode. */
  sort?: TrendPanelSort
  defaultSort?: TrendPanelSort
  onSortChange?: (sort: TrendPanelSort) => void
  selectedId?: string
  onSelect?: (item: TrendPanelItem) => void
  emptyLabel?: string
}
