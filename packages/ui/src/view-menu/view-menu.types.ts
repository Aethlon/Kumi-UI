import type * as React from "react"

export interface ViewMenuOption {
  id: string
  label: string
  icon?: React.ReactNode
  /** Short telemetry hint shown at the right edge, e.g. "GRID". */
  meta?: string
}

export interface ViewMenuProps {
  /** Layouts offered. Defaults to List / Cards / Board / Table. */
  options?: ViewMenuOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string, option: ViewMenuOption) => void
  /** Visible trigger prefix. Defaults to "View". */
  triggerLabel?: string
  align?: "start" | "center" | "end"
  disabled?: boolean
  id?: string
  className?: string
}
