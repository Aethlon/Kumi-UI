import type * as React from "react"

export interface FooterNavLink {
  id: string
  label: React.ReactNode
  /** Destination URL, passed straight to the anchor. No router is assumed. */
  href: string
  active?: boolean
  external?: boolean
  disabled?: boolean
}

export interface FooterNavColumn {
  id: string
  /** Column heading, rendered in dotmatrix uppercase. */
  label: React.ReactNode
  links: FooterNavLink[]
}

export interface FooterNavProps extends React.HTMLAttributes<HTMLElement> {
  /** Link columns. Takes precedence over `items`. */
  columns?: FooterNavColumn[]
  /** Flat link list, used when no columns are given. */
  items?: FooterNavLink[]
  /** Accessible name of the nav landmark. */
  label?: string
  /** Called when a link is clicked (preventDefault on the event to intercept). */
  onNavigate?: (link: FooterNavLink, event: React.MouseEvent<HTMLAnchorElement>) => void
  children?: React.ReactNode
}
