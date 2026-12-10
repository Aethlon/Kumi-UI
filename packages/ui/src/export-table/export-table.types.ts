import type * as React from "react"

export type ExportTableValue = string | number

export interface ExportTableRow {
  id: string
  [key: string]: ExportTableValue | undefined
}

export interface ExportTableColumn {
  key: string
  label: string
  align?: "left" | "right"
  kind?: "text" | "mono" | "number" | "status"
  format?: (value: ExportTableValue | undefined, row: ExportTableRow) => React.ReactNode
  render?: (row: ExportTableRow) => React.ReactNode
  className?: string
  /** Raw value used in the CSV payload instead of reading `row[key]`. */
  csvValue?: (row: ExportTableRow) => string | number
}

export interface ExportTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  columns: ExportTableColumn[]
  rows: ExportTableRow[]
  caption?: string
  label?: string
  copyLabel?: string
  copiedLabel?: string
  showPreview?: boolean
  onCopyCsv?: (csv: string, rows: ExportTableRow[]) => void
  emptyMessage?: string
}
