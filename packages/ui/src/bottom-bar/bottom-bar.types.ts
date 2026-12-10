import type * as React from "react"

import type {
  BottomBarItemVariantProps,
  BottomBarVariantProps,
} from "./bottom-bar.variants"

export interface BottomBarProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "position">,
    BottomBarVariantProps {
  /** Leading slot (primary items). Overrides `children` when provided. */
  start?: React.ReactNode
  /** Trailing slot (actions), pinned to the end. */
  end?: React.ReactNode
  children?: React.ReactNode
}

export interface BottomBarItemProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    BottomBarItemVariantProps {
  /** Active page state: foreground ink and `aria-current="page"`. */
  active?: boolean
}
