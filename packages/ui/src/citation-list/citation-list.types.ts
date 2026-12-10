import type * as React from "react"

export interface CitationListItem {
  id: string
  title: string
  source: string
  excerpt: string
  url?: string
  locator?: string
  year?: string | number
}

export interface CitationListProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  /** Claim sentence shown above the list; its citation ordinal follows the focused item. */
  claim?: string
  citations: CitationListItem[]
  onCitationFocus?: (citation: CitationListItem, index: number) => void
}
