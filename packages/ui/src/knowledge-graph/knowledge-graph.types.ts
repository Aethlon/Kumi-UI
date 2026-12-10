import type * as React from "react"

export interface KnowledgeNode {
  id: string
  label: string
  /** Node kind for the legend and color, e.g. "person" or "org". */
  kind?: string
  /** Explicit position in the 560×300 viewBox. Omit for ring layout. */
  x?: number
  y?: number
}

export interface KnowledgeEdge {
  source: string
  target: string
  label: string
}

export interface KnowledgeGraphProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  nodes: KnowledgeNode[]
  edges?: KnowledgeEdge[]
  title?: string
  selectedId?: string | null
  defaultSelectedId?: string | null
  onSelectNode?: (node: KnowledgeNode) => void
  emptyLabel?: string
}
