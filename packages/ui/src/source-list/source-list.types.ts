import type * as React from "react"

export type SourceListKind = "web" | "doc" | "paper" | "repo"

export interface SourceListSource {
  id: string
  title: string
  url: string
  snippet?: string
  kind?: SourceListKind
  /** ISO date (YYYY-MM-DD) used by the recent sort and printed as accessed. */
  accessed?: string
  /** 0-100 relevance, always printed next to its bar. */
  relevance?: number
}

export interface SourceListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  sources: SourceListSource[]
  title?: string
  defaultSort?: "relevance" | "recent"
  pinnedIds?: string[]
  defaultPinnedIds?: string[]
  onPinToggle?: (source: SourceListSource, pinned: boolean) => void
  onSelect?: (source: SourceListSource) => void
}
