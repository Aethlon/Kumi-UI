import type * as React from "react"

export type ReportTableValue = string | number

export interface ReportTableRow {
  id: string
  [key: string]: ReportTableValue | undefined
}

export interface ReportTableColumn {
  key: string
  label: string
  align?: "left" | "right"
  kind?: "text" | "mono" | "number" | "status"
  format?: (value: ReportTableValue | undefined, row: ReportTableRow) => React.ReactNode
  render?: (row: ReportTableRow) => React.ReactNode
  className?: string
}

export interface ReportTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  title: string
  subtitle?: string
  generatedAt?: string
  columns: ReportTableColumn[]
  rows: ReportTableRow[]
  caption?: string
  footer?: React.ReactNode
  summary?: React.ReactNode
  emptyMessage?: string
}
