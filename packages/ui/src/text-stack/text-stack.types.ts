import type * as React from "react"

export interface TextStackProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Primary line. Truncates on one line; wrap with a plain element instead for prose. */
  title?: React.ReactNode
  /** Secondary muted line under the title. */
  subtitle?: React.ReactNode
  /** Dotmatrix telemetry line (IDs, timestamps, counters). */
  meta?: string
  /** Trailing node pinned opposite the text column (icon, badge, value). */
  trailing?: React.ReactNode
  /** Body content rendered after subtitle/meta inside the stack. */
  children?: React.ReactNode
}
