import type * as React from "react"

export interface MobileNavItem {
  id: string
  label: React.ReactNode
  /** Destination URL, passed straight to the anchor. No router is assumed. */
  href: string
  /** Leading icon (Phosphor, `weight="light"`). */
  icon?: React.ReactNode
  /** Count shown in a `Badge` on the icon. */
  badge?: React.ReactNode
  /** Per-item active override; wins over `activeId` state. */
  active?: boolean
  external?: boolean
  disabled?: boolean
}

export interface MobileNavProps extends React.HTMLAttributes<HTMLElement> {
  /** Bottom-bar items. Omit when passing custom `children`. */
  items?: MobileNavItem[]
  /** Accessible name of the nav landmark. */
  label?: string
  /** Controlled active item id. */
  activeId?: string
  /** Initial active item id when uncontrolled. */
  defaultActiveId?: string
  /** Called when an item is clicked, before navigation proceeds. */
  onActiveChange?: (id: string) => void
  /** Called with the clicked item and the anchor event (preventDefault to intercept). */
  onNavigate?: (item: MobileNavItem, event: React.MouseEvent<HTMLAnchorElement>) => void
  children?: React.ReactNode
}
