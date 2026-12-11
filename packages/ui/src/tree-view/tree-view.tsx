import * as React from "react"

import { useLongPress } from "@kumi/hooks"
import { FileIcon } from "../file-icon/file-icon"
import { ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface TreeNode {
  id: string
  label: string
  children?: TreeNode[]
}

interface TreeViewRowProps {
  node: TreeNode
  depth: number
  hasChildren: boolean
  isOpen: boolean
  isSelected: boolean
  onSelect: (node: TreeNode) => void
  onLongPress?: (id: string, node: TreeNode) => void
}

function TreeViewRow({ node, depth, hasChildren, isOpen, isSelected, onSelect, onLongPress }: TreeViewRowProps) {
  const longPress = useLongPress({
    onLongPress: onLongPress ? () => onLongPress(node.id, node) : undefined,
    disabled: !onLongPress,
  })

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    longPress.handlers.onKeyDown(event)
    if ((event.shiftKey && event.key === "F10") || event.key === "ContextMenu") {
      longPress.handlers.onClickCapture({
        preventDefault() {},
        stopPropagation() {},
      } as unknown as React.MouseEvent)
    }
  }

  return (
    <button
      type="button"
      role="treeitem"
      aria-expanded={hasChildren ? isOpen : undefined}
      aria-selected={isSelected}
      data-selected={isSelected || undefined}
      data-holding={longPress.pressing || undefined}
      onClick={() => onSelect(node)}
      {...longPress.handlers}
      onKeyDown={handleKeyDown}
      className={cn(
        "relative flex min-h-11 w-full touch-manipulation items-center gap-2 overflow-hidden rounded-lg px-2 py-1.5 text-left text-sm outline-none transition-[background-color,color,transform] duration-[120ms] ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] active:bg-accent motion-reduce:transition-none motion-reduce:active:scale-100",
        isSelected
          ? "bg-muted font-normal text-foreground"
          : "font-normal text-muted-foreground hover:bg-muted/60 hover:text-foreground",
      )}
      style={{ paddingLeft: `${depth * 16 + 8}px` }}
    >
      {isSelected ? (
        <span
          aria-hidden
          data-slot="tree-view-selection-indicator"
          className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-brand"
        />
      ) : null}
      {hasChildren ? (
        <ChevronRightIcon
          className={cn(
            "size-3.5 shrink-0 transition-transform duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            isOpen && "rotate-90",
          )}
        />
      ) : (
        <span aria-hidden className="w-3.5 shrink-0 text-center text-[0.5rem] text-muted-foreground/60">•</span>
      )}
      {!hasChildren && node.label.includes(".") ? (
        <FileIcon filename={node.label} />
      ) : null}
      <span className="min-w-0 flex-1 truncate">{node.label}</span>
      <span
        aria-hidden
        data-slot="tree-view-hold"
        className="absolute bottom-0 left-2 h-0.5 rounded-full bg-brand transition-[width] ease-linear motion-reduce:transition-none"
        style={{
          width: longPress.pressing ? "calc(100% - 1rem)" : "0%",
          transitionDuration: longPress.pressing ? `${longPress.threshold}ms` : "120ms",
        }}
      />
    </button>
  )
}

function TreeView({
  nodes,
  defaultExpanded = [],
  selected,
  defaultSelected,
  onSelect,
  onLongPress,
  className,
}: {
  nodes: TreeNode[]
  defaultExpanded?: string[]
  selected?: string
  defaultSelected?: string
  onSelect?: (id: string, node: TreeNode) => void
  /** Shortcut fired by holding a row (500ms) or Shift+F10 / ContextMenu on the focused row.
   *  The row button itself (Enter/Space) remains the visible equivalent activation. */
  onLongPress?: (id: string, node: TreeNode) => void
  className?: string
}) {
  const [expanded, setExpanded] = React.useState<Set<string>>(() => new Set(defaultExpanded))
  const [internal, setInternal] = React.useState(defaultSelected)
  const current = selected ?? internal

  function toggle(id: string) {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function handleSelect(node: TreeNode) {
    if (selected === undefined) setInternal(node.id)
    onSelect?.(node.id, node)
    if (node.children) toggle(node.id)
  }

  function renderNodes(list: TreeNode[], depth: number) {
    return list.map((node) => {
      const hasChildren = !!node.children && node.children.length > 0
      const isOpen = expanded.has(node.id)
      const isSelected = node.id === current
      return (
        <div key={node.id}>
          <TreeViewRow
            node={node}
            depth={depth}
            hasChildren={hasChildren}
            isOpen={isOpen}
            isSelected={isSelected}
            onSelect={handleSelect}
            onLongPress={onLongPress}
          />
          {hasChildren && isOpen ? (
            <div role="group" data-open="" className="s02-list-in">
              {renderNodes(node.children!, depth + 1)}
            </div>
          ) : null}
        </div>
      )
    })
  }

  return (
    <div
      role="tree"
      aria-label="Tree"
      data-slot="tree-view"
      className={cn("flex w-full max-w-xs flex-col gap-0.5 overflow-x-auto overscroll-contain", className)}
    >
      {renderNodes(nodes, 0)}
    </div>
  )
}

export { TreeView }
export type { TreeNode }
