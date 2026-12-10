import type * as React from "react"

export interface LayoutSectionProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Section title, truncated on narrow widths. */
  title?: React.ReactNode
  /** Supporting line under the title. */
  description?: React.ReactNode
  /** Dotmatrix telemetry meta (counts, ranges) beside the title. */
  meta?: string
  /** Right-aligned controls, typically small ghost buttons. */
  actions?: React.ReactNode
  /** Section content. */
  children?: React.ReactNode
}
