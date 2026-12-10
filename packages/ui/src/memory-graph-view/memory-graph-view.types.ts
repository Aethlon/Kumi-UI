import type * as React from "react"

export type MemoryGraphViewNodeKind =
  | "entity"
  | "concept"
  | "source"
  | "memory"

export interface MemoryGraphViewNode {
  id: string
  label: string
  kind: MemoryGraphViewNodeKind
  /** Linked-node count; drives node radius and the printed readout. */
  connections: number
  detail?: string
}

export interface MemoryGraphViewEdge {
  from: string
  to: string
  label?: string
}

export interface MemoryGraphViewProps extends React.HTMLAttributes<HTMLDivElement> {
  nodes: MemoryGraphViewNode[]
  edges: MemoryGraphViewEdge[]
  title?: string
  defaultSelectedId?: string
  selectedId?: string
  onNodeSelect?: (node: MemoryGraphViewNode) => void
}
