export interface TreeNavNode {
  id: string
  label: string
  /** Dotmatrix badge shown at the row end, e.g. `"3"` or `"RUN"`. */
  badge?: string
  disabled?: boolean
  children?: TreeNavNode[]
}

export interface TreeNavProps {
  nodes: TreeNavNode[]
  /** Controlled expanded branch ids. */
  expandedIds?: string[]
  /** Uncontrolled initial expanded ids. Defaults to the first branch. */
  defaultExpandedIds?: string[]
  onExpandedChange?: (ids: string[]) => void
  /** Controlled selected node id. */
  selectedId?: string | null
  /** Uncontrolled initial selection. */
  defaultSelectedId?: string | null
  /** Fired when a row is activated (branch rows also expand/collapse). */
  onSelect?: (node: TreeNavNode) => void
  /** Accessible name of the tree. Defaults to `"Navigation tree"`. */
  label?: string
  disabled?: boolean
  id?: string
  className?: string
}
