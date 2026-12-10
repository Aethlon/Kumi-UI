import type * as React from "react"

export interface CtaBandProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  eyebrow?: string
  title?: React.ReactNode
  description?: React.ReactNode
  /** Primary action slot (usually a Button). */
  primaryAction?: React.ReactNode
  /** Secondary action slot (usually a ghost/outline Button). */
  secondaryAction?: React.ReactNode
  /** Dotmatrix meta line rendered under the copy. */
  meta?: string
  headingLevel?: 2 | 3
  children?: React.ReactNode
}
