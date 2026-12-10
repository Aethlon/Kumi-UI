import type * as React from "react"

export type SelectableRowsValue = string | number

export interface SelectableRowsRow {
  id: string
  [key: string]: SelectableRowsValue | undefined
}

export interface SelectableRowsColumn {
  key: string
  label: string
  align?: "left" | "right"
  kind?: "text" | "mono" | "number" | "status"
  format?: (value: SelectableRowsValue | undefined, row: SelectableRowsRow) => React.ReactNode
  render?: (row: SelectableRowsRow) => React.ReactNode
  className?: string
}

export interface SelectableRowsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  columns: SelectableRowsColumn[]
  rows: SelectableRowsRow[]
  caption?: string
  label?: string
  selectedIds?: readonly string[]
  defaultSelectedIds?: readonly string[]
  onSelectionChange?: (ids: string[], row?: SelectableRowsRow) => void
  rowLabel?: (row: SelectableRowsRow) => string
  emptyMessage?: string
}
