import type * as React from "react"

export interface TocNavItem {
  /** Heading id the link points at (without the `#`). */
  id: string
  label: string
  href?: string
  level?: 1 | 2 | 3
}

export interface TocNavProps extends Omit<React.ComponentProps<"nav">, "onSelect"> {
  items: TocNavItem[]
  activeId?: string
  defaultActiveId?: string
  title?: string
  showIndex?: boolean
  onSelect?: (item: TocNavItem) => void
}
