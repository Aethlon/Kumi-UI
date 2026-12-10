import type * as React from "react"

export interface SettingsPanelItem {
  id: string
  label: string
  description?: string
  checked?: boolean
  disabled?: boolean
}

export interface SettingsPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  triggerLabel?: string
  title?: string
  description?: string
  items?: SettingsPanelItem[]
  align?: "start" | "center" | "end"
  side?: "top" | "right" | "bottom" | "left"
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  onItemChange?: (id: string, checked: boolean, item: SettingsPanelItem) => void
}
