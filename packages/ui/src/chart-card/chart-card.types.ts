import type * as React from "react"

export interface ChartCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: string
  description?: string
  /** Dotmatrix telemetry beside the title, e.g. "LAST 30D". */
  meta?: string
  /** Header actions, usually small Buttons. */
  actions?: React.ReactNode
  footer?: React.ReactNode
  emptyTitle?: string
  emptyDescription?: string
  children?: React.ReactNode
}
