import type * as React from "react"

export type ColumnVisibilityValue = string | number

export interface ColumnVisibilityRow {
  id: string
  [key: string]: ColumnVisibilityValue | undefined
}

export interface ColumnVisibilityColumn {
  key: string
  label: string
  align?: "left" | "right"
  kind?: "text" | "mono" | "number" | "status"
  /** Set false to keep this column always visible. */
  hideable?: boolean
  format?: (value: ColumnVisibilityValue | undefined, row: ColumnVisibilityRow) => React.ReactNode
  render?: (row: ColumnVisibilityRow) => React.ReactNode
  className?: string
}

export interface ColumnVisibilityProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  columns: ColumnVisibilityColumn[]
  rows: ColumnVisibilityRow[]
  caption?: string
  label?: string
  hiddenKeys?: readonly string[]
  defaultHiddenKeys?: readonly string[]
  onHiddenKeysChange?: (hiddenKeys: string[]) => void
  emptyMessage?: string
}
