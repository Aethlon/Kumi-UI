import type * as React from "react"

export interface GroupedTableColumn {
  key: string
  label: string
  align?: "left" | "right" | "center"
}

export interface GroupedTableRowData {
  id: string
  values: Record<string, React.ReactNode>
}

/** A labelled section of rows with an optional trailing `meta` (e.g. a subtotal). */
export interface GroupedTableGroup {
  id: string
  label: React.ReactNode
  rows: GroupedTableRowData[]
  meta?: React.ReactNode
}

export interface GroupedTableLabels {
  expand?: string
  collapse?: string
}

export interface GroupedTableProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: GroupedTableColumn[]
  groups?: GroupedTableGroup[]
  defaultCollapsedIds?: string[]
  collapsedIds?: string[]
  onCollapsedChange?: (ids: string[]) => void
  caption?: React.ReactNode
  labels?: GroupedTableLabels
  emptyMessage?: React.ReactNode
}
