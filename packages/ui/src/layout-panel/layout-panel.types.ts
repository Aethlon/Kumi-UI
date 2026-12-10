import type * as React from "react"

export interface LayoutPanelProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Panel title shown in the padded header row. */
  title?: React.ReactNode
  /** Supporting line under the title. */
  description?: React.ReactNode
  /** Dotmatrix telemetry meta in the header row. */
  meta?: string
  /** Right-aligned header controls. */
  actions?: React.ReactNode
  /** Footer content, separated from the body by a hairline. */
  footer?: React.ReactNode
  /** Dotmatrix telemetry meta in the footer row. */
  footerMeta?: string
  /** Panel body content. */
  children?: React.ReactNode
}
