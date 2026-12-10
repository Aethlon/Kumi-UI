import type * as React from "react"

export interface NavLinkProps extends Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
> {
  /** Destination URL, passed straight to the anchor. No router is assumed. */
  href?: string
  /** Leading icon, rendered before the label. Decorative; give the label text. */
  icon?: React.ReactNode
  /** Marks the link external: opens in a new tab with safe rel unless overridden. */
  external?: boolean
  /** Renders the link inert: no href, unfocusable, aria-disabled. */
  disabled?: boolean
}
