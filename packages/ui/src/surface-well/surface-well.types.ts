import type * as React from "react"

export interface SurfaceWellProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Row label rendered beside the optional icon tile. */
  label?: string
  /** Dotmatrix meta readout opposite the label. */
  meta?: string
  /** Icon node rendered in a bordered tile before the label. */
  icon?: React.ReactNode
  /** Footer row rendered below the children. */
  footer?: React.ReactNode
  /** Highlight the well as the active surface (brand hairline). */
  active?: boolean
  children?: React.ReactNode
}
