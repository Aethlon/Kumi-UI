import type * as React from "react"

export interface PanelProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Heading rendered in the header row. */
  title?: React.ReactNode
  /** Supporting copy rendered under the title. */
  description?: React.ReactNode
  /** Telemetry meta line (dotmatrix), shown under the description. */
  meta?: string
  /** Header actions, rendered at the top-right of the panel header. */
  actions?: React.ReactNode
  /** Footer slot, separated by a hairline. */
  footer?: React.ReactNode
  /** Body content. */
  children?: React.ReactNode
}
