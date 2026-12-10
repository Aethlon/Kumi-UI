import type * as React from "react"

export interface InspectorPanelDevRow {
  id: string
  label: string
  value: string
  meta?: string
}

export interface InspectorPanelDevSection {
  id: string
  title: string
  meta?: string
  defaultOpen?: boolean
  content?: React.ReactNode
  rows?: InspectorPanelDevRow[]
}

export interface InspectorPanelDevProps extends React.HTMLAttributes<HTMLElement> {
  title?: string
  subtitle?: string
  sections?: InspectorPanelDevSection[]
  selectedSectionId?: string
  onSelectSection?: (sectionId: string) => void
  onClose?: () => void
  footerNote?: string
  emptyLabel?: string
}
