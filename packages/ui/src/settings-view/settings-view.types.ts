import type * as React from "react"

export interface SettingsViewRow {
  id: string
  label: string
  description?: string
  /** Shown as a dotmatrix value instead of a switch when provided. */
  value?: string
  checked?: boolean
  disabled?: boolean
}

export interface SettingsViewSection {
  id: string
  title: string
  description?: string
  rows: SettingsViewRow[]
}

export interface SettingsViewProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  sections?: SettingsViewSection[]
  /** Fires when a switch row changes. */
  onRowChange?: (sectionId: string, row: SettingsViewRow, checked: boolean) => void
}
