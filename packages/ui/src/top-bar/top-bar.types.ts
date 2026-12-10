import type * as React from "react"

import type { TopBarVariantProps } from "./top-bar.variants"

export interface TopBarProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "position">,
    TopBarVariantProps {
  /** Leading slot (brand, back button, title). Overrides `children` when provided. */
  start?: React.ReactNode
  /** Trailing slot (actions), pinned to the end. */
  end?: React.ReactNode
  children?: React.ReactNode
}
