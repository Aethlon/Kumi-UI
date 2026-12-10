import type * as React from "react"

export type ExpandableRowsValue = string | number

export interface ExpandableRowsRow {
  id: string
  [key: string]: ExpandableRowsValue | undefined
}

export interface ExpandableRowsColumn {
  key: string
  label: string
  align?: "left" | "right"
  kind?: "text" | "mono" | "number" | "status"
  format?: (value: ExpandableRowsValue | undefined, row: ExpandableRowsRow) => React.ReactNode
  render?: (row: ExpandableRowsRow) => React.ReactNode
  className?: string
}

export interface ExpandableRowsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  columns: ExpandableRowsColumn[]
  rows: ExpandableRowsRow[]
  caption?: string
  label?: string
  expandedIds?: readonly string[]
  defaultExpandedIds?: readonly string[]
  onExpandedChange?: (ids: string[], row: ExpandableRowsRow, expanded: boolean) => void
  renderExpanded?: (row: ExpandableRowsRow) => React.ReactNode
  expandLabel?: (row: ExpandableRowsRow, expanded: boolean) => string
  emptyMessage?: string
}
