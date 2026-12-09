import type * as React from "react"

export interface SectionBlockProps extends React.HTMLAttributes<HTMLElement> {
  /** Micro-label rendered above the heading (dotmatrix, uppercase). */
  eyebrow?: React.ReactNode
  /** Heading slot, rendered inside an `h2`. */
  heading?: React.ReactNode
  /** Supporting copy rendered below the heading. */
  description?: React.ReactNode
  /** Optional trailing actions (e.g. a CTA button) rendered in the header. */
  actions?: React.ReactNode
  /**
   * Dotmatrix section identifier rendered verbatim, e.g. `"01"`.
   * Pair with the native `id` prop when the section needs an anchor target.
   */
  sectionId?: string
  /** Header alignment. @default "start" */
  align?: "start" | "center"
  /** Surface tonal variant. @default "default" */
  surface?: "default" | "muted" | "accent"
  /** Composable content area rendered below the header. */
  children?: React.ReactNode
}
