import type * as React from "react"

export type DetailRowsValue = string | number

export interface DetailRowsRow {
  id: string
  [key: string]: DetailRowsValue | undefined
}

export interface DetailRowsColumn {
  key: string
  label: string
  align?: "left" | "right"
  kind?: "text" | "mono" | "number" | "status"
  format?: (value: DetailRowsValue | undefined, row: DetailRowsRow) => React.ReactNode
  render?: (row: DetailRowsRow) => React.ReactNode
  className?: string
}

export interface DetailRowsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  columns: DetailRowsColumn[]
  rows: DetailRowsRow[]
  caption?: string
  label?: string
  selectedId?: string | null
  defaultSelectedId?: string | null
  onRowSelect?: (row: DetailRowsRow, id: string) => void
  renderDetail?: (row: DetailRowsRow) => React.ReactNode
  detailTitle?: (row: DetailRowsRow) => string
  emptyMessage?: string
}
