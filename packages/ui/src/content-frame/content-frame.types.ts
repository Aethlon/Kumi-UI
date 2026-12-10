import type * as React from "react"

export type ContentFrameWidth = "narrow" | "prose" | "wide" | "full"

export interface ContentFrameProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  /** Eyebrow rendered as a dotmatrix badge above the title. */
  eyebrow?: string
  title?: React.ReactNode
  description?: React.ReactNode
  /** Dotmatrix meta readout opposite the eyebrow. */
  meta?: string
  /** Actions rendered beside the title. */
  actions?: React.ReactNode
  footer?: React.ReactNode
  /** Reading width of the frame. */
  width?: ContentFrameWidth
  /** Show a "Read more" toggle that reveals the children. */
  collapsible?: boolean
  expanded?: boolean
  defaultExpanded?: boolean
  onExpandedChange?: (expanded: boolean) => void
  children?: React.ReactNode
}
