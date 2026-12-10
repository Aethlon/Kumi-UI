import type * as React from "react"

export interface FrameHeaderProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Strip title, truncated on narrow widths. */
  title?: React.ReactNode
  /** Secondary line under the title. */
  description?: React.ReactNode
  /** Dotmatrix telemetry meta (ids, counts, timestamps) beside the title. */
  meta?: string
  /** Right-aligned controls, typically small ghost/secondary buttons. */
  actions?: React.ReactNode
  /** Extra leading content rendered under the title block. */
  children?: React.ReactNode
}
