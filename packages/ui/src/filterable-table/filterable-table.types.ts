import type * as React from "react"

export type FilterableTableValue = string | number

export interface FilterableTableRow {
  id: string
  [key: string]: FilterableTableValue | undefined
}

export interface FilterableTableColumn {
  key: string
  label: string
  align?: "left" | "right"
  kind?: "text" | "mono" | "number" | "status"
  format?: (value: FilterableTableValue | undefined, row: FilterableTableRow) => React.ReactNode
  render?: (row: FilterableTableRow) => React.ReactNode
  className?: string
}

export interface FilterableTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  columns: FilterableTableColumn[]
  rows: FilterableTableRow[]
  caption?: string
  label?: string
  query?: string
  defaultQuery?: string
  onQueryChange?: (query: string) => void
  /** Column keys matched against the query; defaults to every column key. */
  filterKeys?: readonly string[]
  searchPlaceholder?: string
  searchLabel?: string
  emptyMessage?: string
}
