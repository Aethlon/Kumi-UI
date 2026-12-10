import type * as React from "react"

export interface StageFrameProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** Dotmatrix caption in the header, e.g. "STAGE / PREVIEW". */
  label?: string
  /** Dotmatrix meta readout in the header, e.g. "LIVE". */
  meta?: string
  /** Utility actions rendered in the header, opposite the label. */
  actions?: React.ReactNode
  /** Footer row rendered below the stage body. */
  footer?: React.ReactNode
  /** Show a collapse toggle that hides the stage body. */
  collapsible?: boolean
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children?: React.ReactNode
}
