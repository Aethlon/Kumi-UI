import type * as React from "react"

export interface PageNavItem {
  id: string
  label: string
  href?: string
  icon?: React.ReactNode
  badge?: string
  disabled?: boolean
}

export interface PageNavProps extends Omit<React.ComponentProps<"nav">, "onSelect"> {
  items: PageNavItem[]
  activeId?: string
  defaultActiveId?: string
  orientation?: "horizontal" | "vertical"
  onNavigate?: (item: PageNavItem, event: React.MouseEvent<HTMLAnchorElement>) => void
}
