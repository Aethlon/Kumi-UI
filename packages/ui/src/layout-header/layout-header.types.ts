import type * as React from "react"

export interface LayoutHeaderProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Page title shown in the banner, truncated on narrow widths. */
  title?: React.ReactNode
  /** Secondary line under the title. */
  description?: React.ReactNode
  /** Dotmatrix telemetry meta (ids, counts, timestamps) beside the title. */
  meta?: string
  /** Right-aligned banner controls, typically small buttons. */
  actions?: React.ReactNode
  /**
   * Pin the banner to the top of its scroll container (`data-sticky`,
   * opaque background). Pair with the default or muted variant.
   */
  sticky?: boolean
  /** Extra leading content rendered under the title block. */
  children?: React.ReactNode
}
