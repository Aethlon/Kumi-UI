import type * as React from "react"

export interface DashboardNavItem {
  id: string
  label: string
  /** Leading icon element, sized by the caller. */
  icon?: React.ReactNode
}

export interface DashboardShellProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  navItems?: DashboardNavItem[]
  /** Override the rail content entirely (brand, nav, and footer). */
  sidebar?: React.ReactNode
  /** Accessible name for the complementary rail. */
  sidebarLabel?: string
  /** Dotmatrix caption above the rail content. */
  brandLabel?: string
  /** Brand row at the top of the rail. Defaults to a sparkle tile and wordmark. */
  brand?: React.ReactNode
  brandName?: string
  /** User block pinned under the nav in the rail. */
  user?: React.ReactNode
  /** Extra footer content under the user block. */
  footer?: React.ReactNode
  /** Override the header row of the main column. */
  header?: React.ReactNode
  /** Dotmatrix caption at the right of the default header. */
  headerMeta?: string
  activeId?: string
  defaultActiveId?: string
  onActiveChange?: (id: string) => void
  onNavigate?: (id: string) => void
  collapsible?: boolean
  collapsed?: boolean
  defaultCollapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
  children?: React.ReactNode
}
