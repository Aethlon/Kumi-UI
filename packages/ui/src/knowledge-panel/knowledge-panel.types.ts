import type * as React from "react"

export interface KnowledgePanelSource {
  id: string
  title: string
  url: string
  snippet?: string
  accessed?: string
}

export interface KnowledgePanelFact {
  id: string
  text: string
  sourceId?: string
  /** 0–100 extraction confidence, always printed alongside its bar. */
  confidence?: number
}

export interface KnowledgePanelProps extends React.HTMLAttributes<HTMLDivElement> {
  sources: KnowledgePanelSource[]
  facts: KnowledgePanelFact[]
  title?: string
  defaultTab?: "sources" | "facts"
  onSourceSelect?: (source: KnowledgePanelSource) => void
  onFactSelect?: (fact: KnowledgePanelFact) => void
}
