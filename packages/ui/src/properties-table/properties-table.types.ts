import type * as React from "react"

/** One entity property. `editable` defaults to true. */
export interface PropertyRow {
  id: string
  label: string
  value: string
  editable?: boolean
  hint?: string
}

export interface PropertiesTableLabels {
  property?: string
  value?: string
  actions?: string
  edit?: string
}

export interface PropertiesTableProps extends React.HTMLAttributes<HTMLDivElement> {
  properties?: PropertyRow[]
  onValueChange?: (id: string, value: string) => void
  caption?: React.ReactNode
  labels?: PropertiesTableLabels
  emptyMessage?: React.ReactNode
}
