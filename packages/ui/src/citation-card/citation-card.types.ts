import type * as React from "react"

export interface CitationCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Citation ordinal, rendered as a dot-matrix tile. */
  index?: number
  title: string
  source: string
  excerpt: string
  url?: string
  locator?: string
  year?: string | number
  /** Highlights the card, e.g. while its claim is focused in a list. */
  highlighted?: boolean
}
