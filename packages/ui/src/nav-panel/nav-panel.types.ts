import type * as React from "react"

export interface NavPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Panel heading, rendered in the header row. */
  title?: React.ReactNode
  /** Secondary line under the title. */
  description?: React.ReactNode
  /** Right-aligned header content (a link, a count, a button). */
  actions?: React.ReactNode
  /** Footer content, separated from the body by a hairline. */
  footer?: React.ReactNode
  children?: React.ReactNode
}
