import type * as React from "react"

export interface SectionHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Dotmatrix micro-label above the title. */
  eyebrow?: React.ReactNode
  /** Title content, rendered inside an h2/h3/h4 per `headingLevel`. */
  title?: React.ReactNode
  /** Supporting copy under the title. */
  description?: React.ReactNode
  /** Dotmatrix telemetry line (count, updated time). */
  meta?: React.ReactNode
  /** Trailing actions rendered opposite the title on wide screens. */
  actions?: React.ReactNode
  /** Heading level. @default 2 */
  headingLevel?: 2 | 3 | 4
  /** Slot rendered below the header row (sub-nav, filters). */
  children?: React.ReactNode
}
