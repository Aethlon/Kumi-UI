import type * as React from "react"

import type {
  SecondaryNavItemVariantProps,
  SecondaryNavVariantProps,
} from "./secondary-nav.variants"

export interface SecondaryNavProps
  extends React.HTMLAttributes<HTMLElement>,
    SecondaryNavVariantProps {
  /** Trailing slot (meta readout, secondary actions), pinned to the end. */
  end?: React.ReactNode
  children?: React.ReactNode
}

export interface SecondaryNavItemProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    SecondaryNavItemVariantProps {
  /** Active page state: foreground underline plus `aria-current="page"`. */
  active?: boolean
}
