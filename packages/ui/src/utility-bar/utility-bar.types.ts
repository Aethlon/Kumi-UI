import type * as React from "react"

import type {
  UtilityBarItemVariantProps,
  UtilityBarVariantProps,
} from "./utility-bar.variants"

export interface UtilityBarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    UtilityBarVariantProps {
  /** Leading meta slot (status, environment, counters). Overrides `children`. */
  start?: React.ReactNode
  /** Trailing slot (utility links/actions), pinned to the end. */
  end?: React.ReactNode
  children?: React.ReactNode
}

export interface UtilityBarItemProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    UtilityBarItemVariantProps {}
