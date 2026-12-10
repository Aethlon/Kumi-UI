import type * as React from "react"

export interface HeaderNavItem {
  id: string
  label: React.ReactNode
  /** Destination URL, passed straight to the anchor. No router is assumed. */
  href: string
  /** Leading icon (Phosphor, `weight="light"`). */
  icon?: React.ReactNode
  /** Count shown in a `Badge` after the label. */
  badge?: React.ReactNode
  /** Per-item active override; wins over `activeId` state. */
  active?: boolean
  external?: boolean
  disabled?: boolean
}

export interface HeaderNavProps extends React.HTMLAttributes<HTMLElement> {
  /** Link items. Omit when passing custom `children`. */
  items?: HeaderNavItem[]
  /** Accessible name of the nav landmark. */
  label?: string
  /** Controlled active item id. */
  activeId?: string
  /** Initial active item id when uncontrolled. */
  defaultActiveId?: string
  /** Called when a link is clicked, before navigation proceeds. */
  onActiveChange?: (id: string) => void
  /** Called with the clicked item and the anchor event (preventDefault to intercept). */
  onNavigate?: (item: HeaderNavItem, event: React.MouseEvent<HTMLAnchorElement>) => void
  /** Hide below the `md` breakpoint, for use inside a collapsing site header. */
  collapse?: boolean
  children?: React.ReactNode
}
