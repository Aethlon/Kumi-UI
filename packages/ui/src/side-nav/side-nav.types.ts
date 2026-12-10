import type * as React from "react"

import type {
  SideNavItemVariantProps,
  SideNavVariantProps,
} from "./side-nav.variants"

export interface SideNavProps
  extends React.HTMLAttributes<HTMLElement>,
    SideNavVariantProps {
  /** Header slot above the scrollable list (brand or collapse toggle). */
  header?: React.ReactNode
  /** Footer slot below the list (user card, collapse toggle). */
  footer?: React.ReactNode
  /** Icon-only rail: width shrinks and item/section labels hide. */
  collapsed?: boolean
  children?: React.ReactNode
}

export interface SideNavItemProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    SideNavItemVariantProps {
  /** Active page state: muted fill, brand edge bar, `aria-current="page"`. */
  active?: boolean
  /** Leading icon node, rendered decorative (`aria-hidden`). */
  icon?: React.ReactNode
}

export interface SideNavSectionProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Section heading in dotmatrix type; hidden while collapsed. */
  label?: string
}
