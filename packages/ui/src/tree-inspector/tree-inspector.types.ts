import type * as React from "react"

export interface TreeInspectorNode {
  id: string
  label: string
  meta?: string
  kind?: string
  children?: TreeInspectorNode[]
}

export interface TreeInspectorProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  nodes?: TreeInspectorNode[]
  emptyLabel?: string
  searchPlaceholder?: string
  defaultExpandedIds?: string[]
  selectedId?: string
  onSelectNode?: (node: TreeInspectorNode) => void
}
