import type * as React from "react"

export interface ComponentTreeNode {
  id: string
  name: string
  filePath?: string
  propsCount?: number
  renderCount?: number
  children?: ComponentTreeNode[]
}

export interface ComponentTreeProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  nodes?: ComponentTreeNode[]
  emptyLabel?: string
  searchPlaceholder?: string
  defaultExpandedIds?: string[]
  selectedId?: string
  showRenderCount?: boolean
  onSelectNode?: (node: ComponentTreeNode) => void
}
