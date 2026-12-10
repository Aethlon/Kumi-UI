import type * as React from "react"

export interface MenuTriggerItem {
  id: string
  label: string
  icon?: React.ReactNode
  shortcut?: string
  destructive?: boolean
  disabled?: boolean
}

export interface MenuTriggerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: MenuTriggerItem[]
  label: string
  icon?: React.ReactNode
  menuLabel?: string
  align?: "start" | "center" | "end"
  side?: "top" | "bottom" | "left" | "right"
  chevron?: boolean
  disabled?: boolean
  onSelect?: (id: string, item: MenuTriggerItem) => void
}
