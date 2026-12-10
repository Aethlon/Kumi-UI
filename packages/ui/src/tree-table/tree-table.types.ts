import type * as React from "react"

export interface TreeTableColumn {
  key: string
  label: string
  align?: "left" | "right" | "center"
}

/** A node in the tree. The first column shows `label`; other columns read `values[key]`. */
export interface TreeTableNode {
  id: string
  label: React.ReactNode
  values?: Record<string, React.ReactNode>
  children?: TreeTableNode[]
}

export interface TreeTableLabels {
  expandAll?: string
  collapseAll?: string
  expand?: string
  collapse?: string
}

export interface TreeTableProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: TreeTableColumn[]
  nodes?: TreeTableNode[]
  defaultExpandedIds?: string[]
  expandedIds?: string[]
  onExpandedChange?: (ids: string[]) => void
  /** Show Expand all / Collapse all controls above the table. Defaults to true. */
  showExpandAll?: boolean
  caption?: React.ReactNode
  labels?: TreeTableLabels
  emptyMessage?: React.ReactNode
}
