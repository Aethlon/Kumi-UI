import type * as React from "react"

export interface EditableGridColumn {
  key: string
  label: string
  align?: "left" | "right" | "center"
  /** Defaults to true. Non-editable columns stay read-only while editing. */
  editable?: boolean
}

export interface EditableGridRow {
  id: string
  values: Record<string, string>
}

export interface EditableGridLabels {
  edit?: string
  save?: string
  cancel?: string
  saving?: string
  saved?: string
  unsaved?: string
  actions?: string
}

export interface EditableGridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: EditableGridColumn[]
  rows?: EditableGridRow[]
  /** Called with the next row on save. May be async; a rejection keeps the row in edit mode and shows the error. */
  onSave?: (row: EditableGridRow) => void | Promise<void>
  onCancel?: (id: string) => void
  caption?: React.ReactNode
  labels?: EditableGridLabels
  emptyMessage?: React.ReactNode
}
