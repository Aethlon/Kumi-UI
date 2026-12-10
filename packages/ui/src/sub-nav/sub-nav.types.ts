import type * as React from "react"

import type {
  SubNavItemVariantProps,
  SubNavVariantProps,
} from "./sub-nav.variants"

export interface SubNavProps
  extends React.HTMLAttributes<HTMLElement>,
    SubNavVariantProps {
  children?: React.ReactNode
}

export interface SubNavItemProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    SubNavItemVariantProps {
  /** Active page state: foreground underline plus `aria-current="page"`. */
  active?: boolean
}
