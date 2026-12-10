import type * as React from "react"

/** One specification row: a named attribute, its value and optional unit/note. */
export interface SpecTableRow {
  id: string
  name: string
  value: React.ReactNode
  unit?: string
  note?: string
}

export interface SpecTableLabels {
  specification?: string
  value?: string
  unit?: string
}

export interface SpecTableProps extends React.HTMLAttributes<HTMLDivElement> {
  rows?: SpecTableRow[]
  caption?: React.ReactNode
  labels?: SpecTableLabels
  emptyMessage?: React.ReactNode
  defaultExpandedId?: string | null
  onExpandedChange?: (id: string | null) => void
}
