import type * as React from "react"

export interface SidebarShellItem {
  id: string
  label: string
  /** Leading icon element, sized by the caller. */
  icon?: React.ReactNode
  /** Dotmatrix count pill shown at the trailing edge. */
  badge?: string
}

export interface SidebarShellSection {
  id: string
  /** Dotmatrix section caption. Omit for an unlabelled group. */
  label?: string
  items: SidebarShellItem[]
}

export type SidebarShellChrome = "default" | "inset" | "floating" | "quiet"

export interface SidebarShellProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onChange"> {
  sections: SidebarShellSection[]
  /** Accessible name for the sidebar landmark. */
  sidebarLabel?: string
  /** Brand row at the top of the rail. Defaults to a sparkle tile and wordmark. */
  brand?: React.ReactNode
  brandName?: string
  /** Footer content pinned to the bottom of the rail. */
  footer?: React.ReactNode
  activeId?: string
  defaultActiveId?: string
  onActiveChange?: (id: string) => void
  /** Chrome variant for the rail. Also drives the frame when `default` or `quiet`. */
  railVariant?: SidebarShellChrome
  collapsible?: boolean
  collapsed?: boolean
  defaultCollapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
  children?: React.ReactNode
}
