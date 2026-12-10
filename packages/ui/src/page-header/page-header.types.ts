import type * as React from "react"

export interface PageHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Dotmatrix micro-label above the title. */
  eyebrow?: React.ReactNode
  /** Title content, rendered inside an h1/h2/h3 per `headingLevel`. */
  title?: React.ReactNode
  /** Supporting copy under the title. */
  description?: React.ReactNode
  /** Dotmatrix telemetry line (timestamps, counts, ids). */
  meta?: React.ReactNode
  /** Breadcrumb trail rendered above the eyebrow (usually a `<nav>`). */
  breadcrumbs?: React.ReactNode
  /** Trailing actions rendered opposite the title on wide screens. */
  actions?: React.ReactNode
  /** Heading level for the title. @default 1 */
  headingLevel?: 1 | 2 | 3
  /** Content rendered below the header row (e.g. page tabs). */
  children?: React.ReactNode
}
