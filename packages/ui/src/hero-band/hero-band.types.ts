import type * as React from "react"

export interface HeroBandProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "title"> {
  eyebrow?: string
  title?: React.ReactNode
  /** Emphasised accent words appended to the title (Inter italic). */
  accent?: string
  description?: React.ReactNode
  actions?: React.ReactNode
  /** Dotmatrix meta line rendered under the actions. */
  meta?: string
  /** Media slot rendered beside (or below, when centred) the copy. */
  media?: React.ReactNode
  headingLevel?: 1 | 2
  children?: React.ReactNode
}
