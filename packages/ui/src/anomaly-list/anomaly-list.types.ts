import type * as React from "react"

export type AnomalyListTone = "info" | "warning" | "critical"

export interface AnomalyListItem {
  id: string
  title: string
  metric?: string
  observed?: string | number
  expected?: string | number
  /** Signed deviation, e.g. 38.2 for +38.2%. */
  deviationPercent?: number
  tone?: AnomalyListTone
  time?: string
}

export interface AnomalyListProps
  extends Omit<React.HTMLAttributes<HTMLUListElement>, "onSelect"> {
  items: AnomalyListItem[]
  selectedId?: string
  onSelect?: (item: AnomalyListItem) => void
  emptyLabel?: string
  ariaLabel?: string
}
