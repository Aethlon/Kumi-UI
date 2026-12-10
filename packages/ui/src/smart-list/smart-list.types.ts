import type * as React from "react"

export interface SmartListItem {
  id: string
  title: string
  description?: string
  /** Relevance score from 0 to 1. Rendered as a dotmatrix percent plus meter. */
  score: number
  /** Dotmatrix meta, for example an ID or age. */
  meta?: string
  /** Short pill label, for example "risky". */
  tag?: string
}

export interface SmartListProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange" | "defaultValue" | "onSelect">{
  items: SmartListItem[]
  /** Optional list heading. */
  title?: string
  /** Dotmatrix caption beside the heading. */
  meta?: string
  /** Sort rows by descending score. Defaults to true. */
  sorted?: boolean
  /** Controlled selected item id. Leave unset for internal state. */
  selectedId?: string
  defaultSelectedId?: string
  onSelect?: (item: SmartListItem) => void
  emptyMessage?: string
  children?: React.ReactNode
}
