import type * as React from "react"

export type RecommendationImpact = "high" | "medium" | "low"

export interface RecommendationItem {
  /** Stable key for selection / apply state. */
  id: string
  /** Recommendation headline. */
  title: string
  /** Why this is recommended. */
  rationale?: React.ReactNode
  /** Expected impact; rendered as a Badge. Defaults to "medium". */
  impact?: RecommendationImpact
  /** Model confidence, 0–100; rendered as a Progress bar when present. */
  confidence?: number
  /** Effort label, e.g. "2h" or "Low effort". */
  effort?: string
  /** Grouping label shown as dotmatrix meta. */
  category?: string
}

export interface RecommendationListProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Ranked recommendations, rendered in array order. */
  items: RecommendationItem[]
  /** Panel heading. */
  title?: React.ReactNode
  /** Secondary line under the heading. */
  subtitle?: React.ReactNode
  /** Empty-state copy when `items` is empty. */
  emptyLabel?: React.ReactNode
  /** Label for the per-row apply button. */
  applyLabel?: React.ReactNode
  /** Controlled selected ids (checkboxes). */
  selectedIds?: string[]
  /** Initial selected ids when uncontrolled. */
  defaultSelectedIds?: string[]
  /** Fired with the next selected ids on every checkbox toggle. */
  onSelectionChange?: (ids: string[]) => void
  /** Fired when a row's Apply button is clicked. */
  onApply?: (item: RecommendationItem) => void
}
