import type * as React from "react"

export interface BreadcrumbTrailItem {
  label: string
  href?: string
}

export interface BreadcrumbTrailProps
  extends Omit<React.ComponentProps<"nav">, "children"> {
  items: BreadcrumbTrailItem[]
  /**
   * Maximum visible crumbs before the middle collapses behind the
   * ellipsis menu. Clamped to a minimum of 3.
   */
  maxItems?: number
  /** Fired when a non-link crumb (or any crumb) is activated. */
  onItemClick?: (item: BreadcrumbTrailItem, index: number) => void
}
