import type * as React from "react"

export interface DataGridColumn {
  key: string
  label: string
  align?: "left" | "right" | "center"
  /** Defaults to true. Non-editable cells render as plain text. */
  editable?: boolean
}

export interface DataGridRow {
  id: string
  values: Record<string, string>
}

export interface DataGridLabels {
  selectAll?: string
  selectRow?: string
}

export interface DataGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  columns?: DataGridColumn[]
  rows?: DataGridRow[]
  selectable?: boolean
  selectedIds?: string[]
  onSelectionChange?: (ids: string[]) => void
  /** Receives the full next rows array after a cell commit. */
  onChange?: (rows: DataGridRow[]) => void
  caption?: React.ReactNode
  labels?: DataGridLabels
  emptyMessage?: React.ReactNode
}
