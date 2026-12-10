export interface FolderTreeNode {
  id: string
  label: string
  /** Item count shown as a dotmatrix readout at the row end. */
  count?: number
  disabled?: boolean
  children?: FolderTreeNode[]
}

export interface FolderTreeProps {
  nodes: FolderTreeNode[]
  /** Controlled expanded folder ids. */
  expandedIds?: string[]
  /** Uncontrolled initial expanded ids. Defaults to the first folder. */
  defaultExpandedIds?: string[]
  onExpandedChange?: (ids: string[]) => void
  /** Controlled active folder id. */
  selectedId?: string | null
  /** Uncontrolled initial active folder. */
  defaultSelectedId?: string | null
  /** Fired when a folder row is activated (folders also expand/collapse). */
  onSelect?: (node: FolderTreeNode) => void
  /** Shortcut fired by holding a row (500ms) or Shift+F10 / ContextMenu on the focused row.
   *  The row button itself (Enter/Space) remains the visible equivalent activation. */
  onLongPress?: (node: FolderTreeNode) => void
  /** Accessible name of the tree. Defaults to `"Folders"`. */
  label?: string
  disabled?: boolean
  id?: string
  className?: string
}
