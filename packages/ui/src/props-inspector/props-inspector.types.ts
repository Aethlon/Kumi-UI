import type * as React from "react"

export interface PropsInspectorRow {
  id: string
  name: string
  type: string
  value: string
  required?: boolean
  description?: string
}

export interface PropsInspectorProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  rows?: PropsInspectorRow[]
  emptyLabel?: string
  searchPlaceholder?: string
  selectedId?: string
  onRowSelect?: (row: PropsInspectorRow) => void
  onCopyValue?: (row: PropsInspectorRow) => void
}
