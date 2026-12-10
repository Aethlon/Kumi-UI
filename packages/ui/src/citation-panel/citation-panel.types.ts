import type * as React from "react"

export interface CitationPanelCitation {
  id: string
  /** Citation number shown in the index tile (1 renders as [1]). */
  index: number
  title: string
  url: string
  /** The exact claim this citation supports. */
  claim?: string
  snippet?: string
  accessed?: string
}

export interface CitationPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  citations: CitationPanelCitation[]
  title?: string
  defaultSelectedId?: string
  selectedId?: string
  onSelect?: (citation: CitationPanelCitation) => void
  /** Fires from the expanded “jump to claim” action. */
  onJump?: (citation: CitationPanelCitation) => void
}
