import type * as React from "react"

export interface DrawerNavLink {
  id: string
  label: React.ReactNode
  /** Destination URL, passed straight to the anchor. No router is assumed. */
  href: string
  /** Leading icon (Phosphor, `weight="light"`). */
  icon?: React.ReactNode
  /** Optional secondary line under the label. */
  description?: React.ReactNode
  /** Count or status shown in a `Badge` at the trailing edge. */
  badge?: React.ReactNode
  /** Per-item active override; wins over `activeId` state. */
  active?: boolean
  external?: boolean
  disabled?: boolean
}

export interface DrawerNavGroup {
  id: string
  /** Group heading. Omit for an ungrouped link list. */
  label?: React.ReactNode
  /** Leading icon beside the group label. */
  icon?: React.ReactNode
  /** Count shown in a `Badge` beside the group label. */
  badge?: React.ReactNode
  /** Initial open state. The first labelled group opens by default. */
  defaultOpen?: boolean
  /** Controlled open state for this group. */
  open?: boolean
  links: DrawerNavLink[]
}

export interface DrawerNavProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Grouped links. Takes precedence over `items`. */
  groups?: DrawerNavGroup[]
  /** Flat link list, used when no groups are given. */
  items?: DrawerNavLink[]
  /** Accessible name of the inner nav landmark. */
  label?: string
  /** Header title above the groups. */
  title?: React.ReactNode
  /** Secondary line under the title. */
  description?: React.ReactNode
  /** Right-aligned header content. */
  actions?: React.ReactNode
  /** Footer content under a hairline (for example the signed-in user row). */
  footer?: React.ReactNode
  /** Controlled active link id. */
  activeId?: string
  /** Initial active link id when uncontrolled. */
  defaultActiveId?: string
  /** Called when a link is clicked, before navigation proceeds. */
  onActiveChange?: (id: string) => void
  /** Called with the clicked link and the anchor event (preventDefault to intercept). */
  onNavigate?: (link: DrawerNavLink, event: React.MouseEvent<HTMLAnchorElement>) => void
  /** Replaces groups/items entirely (header and footer still render). */
  children?: React.ReactNode
}
