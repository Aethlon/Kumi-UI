import type * as React from "react"

export interface FormSectionProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Section heading text, rendered as the section heading. */
  title?: React.ReactNode
  /** Supporting copy under the heading. */
  description?: React.ReactNode
  /** Optional trailing header content, e.g. a status badge or a small action. */
  meta?: React.ReactNode
  /** Section body. */
  children?: React.ReactNode
}
