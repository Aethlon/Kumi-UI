import type * as React from "react"

import type { EntityType } from "../entity-card/entity-card.types"

export interface EntityGraphNode {
  id: string
  label: string
  type?: EntityType
  mentions?: number
  /** Explicit position in the 640×400 viewBox. Omit for ring layout. */
  x?: number
  y?: number
}

export interface EntityGraphEdge {
  source: string
  target: string
  label?: string
}

export interface EntityGraphProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  nodes: EntityGraphNode[]
  edges?: EntityGraphEdge[]
  title?: string
  selectedId?: string | null
  defaultSelectedId?: string | null
  onSelectNode?: (node: EntityGraphNode) => void
  emptyLabel?: string
}
