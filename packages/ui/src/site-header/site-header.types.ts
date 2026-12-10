import type * as React from "react"

export interface SiteHeaderProps extends React.HTMLAttributes<HTMLElement> {
  /** Brand slot. Wins over the `brandLabel`/`brandMark` composite; rendered as-is. */
  brand?: React.ReactNode
  /** Brand label text for the built-in composite brand anchor. */
  brandLabel?: React.ReactNode
  /** Secondary line under the brand label (dotmatrix meta). */
  brandMeta?: React.ReactNode
  /** Mark shown before the brand label in the composite anchor. */
  brandMark?: React.ReactNode
  /** Destination for the composite brand anchor. No router is assumed. */
  brandHref?: string
  /** Primary navigation slot (for example a `HeaderNav`). Hidden below `md`. */
  nav?: React.ReactNode
  /** Right-aligned actions (for example `Button`s or an `Avatar`). */
  actions?: React.ReactNode
  /** Dotmatrix meta slot, shown only on large screens. */
  meta?: React.ReactNode
  /** Collapsed navigation rendered in the panel under the bar when the menu is open. */
  mobileNav?: React.ReactNode
  /** Controlled mobile-panel state. */
  menuOpen?: boolean
  /** Initial mobile-panel state when uncontrolled. */
  defaultMenuOpen?: boolean
  /** Called when the mobile menu toggle changes the panel state. */
  onMenuOpenChange?: (open: boolean) => void
  /** Alternative to `nav`: rendered in the (desktop-only) nav slot. */
  children?: React.ReactNode
}
