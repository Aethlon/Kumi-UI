import type * as React from "react"

export interface DomTreeNode {
  id: string
  tag: string
  attributes?: Record<string, string>
  text?: string
  children?: DomTreeNode[]
}

export interface DomTreeProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  nodes?: DomTreeNode[]
  emptyLabel?: string
  searchPlaceholder?: string
  defaultExpandedIds?: string[]
  selectedId?: string
  onSelectNode?: (node: DomTreeNode) => void
}
