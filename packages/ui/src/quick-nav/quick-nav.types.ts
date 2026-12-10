import type * as React from "react"

export interface QuickNavItem {
  id: string
  label: string
  href?: string
  shortcut?: string
  icon?: React.ReactNode
  disabled?: boolean
}

export interface QuickNavProps extends Omit<React.ComponentProps<"nav">, "onSelect"> {
  items: QuickNavItem[]
  activeId?: string
  defaultActiveId?: string
  onNavigate?: (item: QuickNavItem) => void
}
