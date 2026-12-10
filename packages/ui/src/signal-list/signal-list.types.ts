import type * as React from "react"

export type SignalListStatus = "healthy" | "warning" | "critical" | "neutral"

export interface SignalListItem {
  id: string
  label: string
  value: string | number
  unit?: string
  delta?: number
  /** When true, a falling delta is good. */
  invertDelta?: boolean
  status?: SignalListStatus
  /** Sparkline series for the row (needs 2+ points). */
  data?: number[]
}

export interface SignalListProps
  extends Omit<React.HTMLAttributes<HTMLUListElement>, "onSelect"> {
  items: SignalListItem[]
  selectedId?: string
  onSelect?: (item: SignalListItem) => void
  emptyLabel?: string
  ariaLabel?: string
}
