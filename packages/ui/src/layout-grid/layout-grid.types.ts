import type * as React from "react"

export type LayoutGridSpan = "1" | "2" | "3" | "4" | "6" | "8" | "12"

export interface LayoutGridProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  children?: React.ReactNode
}

export interface LayoutGridItemProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Column span on sm+ (for the twelve-column variant). */
  span?: LayoutGridSpan
  /** Highlight the cell as active (brand hairline). */
  active?: boolean
  children?: React.ReactNode
}
