import type * as React from "react"

export interface StateInspectorNode {
  id: string
  label: string
  value?: unknown
  children?: StateInspectorNode[]
}

export interface StateInspectorProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  title?: string
  nodes?: StateInspectorNode[]
  emptyLabel?: string
  searchPlaceholder?: string
  defaultExpandedIds?: string[]
  selectedId?: string
  onSelectNode?: (node: StateInspectorNode) => void
}
