import type * as React from "react"

export interface MenuPanelItem {
  id: string
  label: string
  icon?: React.ReactNode
  shortcut?: string
  description?: string
  destructive?: boolean
  disabled?: boolean
}

export interface MenuPanelGroup {
  id: string
  label?: string
  items: MenuPanelItem[]
}

export interface MenuPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  triggerLabel?: string
  groups?: MenuPanelGroup[]
  align?: "start" | "center" | "end"
  side?: "top" | "right" | "bottom" | "left"
  onSelect?: (id: string, item: MenuPanelItem) => void
}
