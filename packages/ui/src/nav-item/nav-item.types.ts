import type * as React from "react"

export interface NavItemProps extends Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  "href"
> {
  /** Destination URL, passed straight to the anchor. No router is assumed. */
  href?: string
  /** Leading icon (Phosphor, `weight="light"`), rendered before the label. */
  icon?: React.ReactNode
  /** Optional secondary line under the label. */
  description?: React.ReactNode
  /** Count or status shown in a `Badge` at the trailing edge. */
  badge?: React.ReactNode
  /** Custom trailing content (chevron, kbd hint…), rendered after the badge. */
  trailing?: React.ReactNode
  /** Marks the item external: trailing arrow glyph unless overridden via `trailing`. */
  external?: boolean
  /** Renders the item inert: no href, unfocusable, `aria-disabled`. */
  disabled?: boolean
}
