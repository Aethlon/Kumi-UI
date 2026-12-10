import type * as React from "react"

export type SummaryColumnFormat = "text" | "number" | "currency" | "percent"

export interface SummaryTableColumn {
  key: string
  label: string
  align?: "left" | "right" | "center"
  format?: SummaryColumnFormat
}

export interface SummaryTableRow {
  id: string
  values: Record<string, React.ReactNode | number>
}

export interface SummaryTableLabels {
  total?: string
}

export interface SummaryTableProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: SummaryTableColumn[]
  rows?: SummaryTableRow[]
  /** Explicit footer amounts per column key; overrides computed sums. */
  totals?: Record<string, number>
  totalLabel?: string
  currency?: string
  caption?: React.ReactNode
  labels?: SummaryTableLabels
  emptyMessage?: React.ReactNode
}
