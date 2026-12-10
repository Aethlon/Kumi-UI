import type * as React from "react"

export type TwoColumnLayoutSurface = "plain" | "panel" | "well"

export interface TwoColumnLayoutProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Primary (first) column content. Falls back to `children`. */
  lead?: React.ReactNode
  /** Secondary (second) column content. */
  trail?: React.ReactNode
  /** Swap the visual order of the columns at `md` and up. */
  reverse?: boolean
  /** Chrome applied to the trail column. */
  surface?: TwoColumnLayoutSurface
  children?: React.ReactNode
}
