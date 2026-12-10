import type * as React from "react"

export interface InspectorPanelRow {
  id: string
  label: string
  value: string
  meta?: string
}

export interface InspectorPanelSection {
  id: string
  title: string
  rows: InspectorPanelRow[]
  defaultOpen?: boolean
}

export interface InspectorPanelProps extends React.HTMLAttributes<HTMLElement> {
  title?: string
  description?: string
  sections?: InspectorPanelSection[]
  emptyLabel?: string
  footerNote?: string
  onClose?: () => void
}
