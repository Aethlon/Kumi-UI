import type * as React from "react"

import type {
  AdminBarItemVariantProps,
  AdminBarVariantProps,
} from "./admin-bar.variants"

export interface AdminBarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    AdminBarVariantProps {
  /** Leading admin slot (console label, environment). Overrides `children`. */
  start?: React.ReactNode
  /** Trailing admin actions (review, exit), pinned to the end. */
  end?: React.ReactNode
  children?: React.ReactNode
}

export interface AdminBarItemProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    AdminBarItemVariantProps {
  /** Active admin section: full opacity plus underline. */
  active?: boolean
}
