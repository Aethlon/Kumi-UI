import type * as React from "react"

export type SortableTableValue = string | number
export type SortableTableSortDirection = "asc" | "desc"

export interface SortableTableRow {
  id: string
  [key: string]: SortableTableValue | undefined
}

export interface SortableTableColumn {
  key: string
  label: string
  align?: "left" | "right"
  kind?: "text" | "mono" | "number" | "status"
  sortable?: boolean
  format?: (value: SortableTableValue | undefined, row: SortableTableRow) => React.ReactNode
  render?: (row: SortableTableRow) => React.ReactNode
  className?: string
}

export interface SortableTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  columns: SortableTableColumn[]
  rows: SortableTableRow[]
  caption?: string
  label?: string
  sortKey?: string | null
  sortDirection?: SortableTableSortDirection
  defaultSortKey?: string | null
  defaultSortDirection?: SortableTableSortDirection
  onSortChange?: (sortKey: string | null, direction: SortableTableSortDirection) => void
  emptyMessage?: string
}
