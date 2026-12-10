export type FileTreeKind = "folder" | "file" | "image" | "doc" | "code"

export interface FileTreeNode {
  id: string
  label: string
  /** Icon kind. Defaults to `"folder"` for branches, `"file"` for leaves. */
  kind?: FileTreeKind
  /** Item count for folders, shown as a dotmatrix readout. */
  count?: number
  disabled?: boolean
  children?: FileTreeNode[]
}

export interface FileTreeNavProps {
  nodes: FileTreeNode[]
  /** Controlled expanded branch ids. */
  expandedIds?: string[]
  /** Uncontrolled initial expanded ids. Defaults to the first branch. */
  defaultExpandedIds?: string[]
  onExpandedChange?: (ids: string[]) => void
  /** Controlled active (highlighted) node id. */
  activeId?: string | null
  /** Uncontrolled initial active node. */
  defaultActiveId?: string | null
  /** Fired when a row is activated (branches also expand/collapse). */
  onActiveChange?: (node: FileTreeNode) => void
  /** Shortcut fired by holding a row (500ms) or Shift+F10 / ContextMenu on the focused row.
   *  The row button itself (Enter/Space) remains the visible equivalent activation. */
  onLongPress?: (node: FileTreeNode) => void
  /** Accessible name of the tree. Defaults to `"Files"`. */
  label?: string
  disabled?: boolean
  id?: string
  className?: string
}
