import type * as React from "react"

export type CompactTableValue = string | number

export interface CompactTableRow {
  id: string
  [key: string]: CompactTableValue | undefined
}

export interface CompactTableColumn {
  key: string
  label: string
  align?: "left" | "right"
  kind?: "text" | "mono" | "number" | "status"
  format?: (value: CompactTableValue | undefined, row: CompactTableRow) => React.ReactNode
  render?: (row: CompactTableRow) => React.ReactNode
  className?: string
}

export interface CompactTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  columns: CompactTableColumn[]
  rows: CompactTableRow[]
  caption?: string
  label?: string
  showCount?: boolean
  emptyMessage?: string
}
