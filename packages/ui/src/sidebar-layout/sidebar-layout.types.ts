import type * as React from "react"

export type SidebarLayoutWidth = "sm" | "default" | "lg"

export interface SidebarLayoutProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Sidebar navigation/content rendered in the rail. */
  sidebar?: React.ReactNode
  /** Accessible name for the complementary sidebar landmark. */
  sidebarLabel?: string
  /** Dotmatrix caption above the sidebar content. */
  sidebarMeta?: string
  /** Header row rendered at the top of the main column. */
  header?: React.ReactNode
  position?: "start" | "end"
  width?: SidebarLayoutWidth
  /** Show the rail collapse toggle. */
  collapsible?: boolean
  collapsed?: boolean
  defaultCollapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
  children?: React.ReactNode
}
