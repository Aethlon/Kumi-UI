import type * as React from "react"

export interface AnchorNavItem {
  id: string
  label: string
  href?: string
}

export interface AnchorNavProps extends Omit<React.ComponentProps<"nav">, "onSelect"> {
  items: AnchorNavItem[]
  activeId?: string
  defaultActiveId?: string
  sticky?: boolean
  showHash?: boolean
  onSelect?: (item: AnchorNavItem) => void
}
