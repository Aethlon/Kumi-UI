import * as React from "react"

import { FileIcon } from "@/components/ui/file-icon"
import { ChevronRightIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

interface TreeNode {
  id: string
  label: string
  children?: TreeNode[]
}

function TreeView({
  nodes,
  defaultExpanded = [],
  selected,
  defaultSelected,
  onSelect,
  className,
}: {
  nodes: TreeNode[]
  defaultExpanded?: string[]
  selected?: string
  defaultSelected?: string
  onSelect?: (id: string, node: TreeNode) => void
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
          <button
            type="button"
            role="treeitem"
            aria-expanded={hasChildren ? isOpen : undefined}
            aria-selected={isSelected}
            onClick={() => handleSelect(node)}
            className={cn(
              "flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-2 focus-visible:ring-ring/50",
              isSelected
                ? "bg-muted font-normal text-foreground"
                : "font-normal text-muted-foreground hover:bg-muted/60 hover:text-foreground",
            )}
            style={{ paddingLeft: `${depth * 16 + 8}px` }}
          >
            {hasChildren ? (
              <ChevronRightIcon
                className={cn(
                  "size-3.5 shrink-0 transition-transform duration-300 ease-[var(--ease-smooth)]",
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
          </button>
          {hasChildren && isOpen ? (
            <div role="group">{renderNodes(node.children!, depth + 1)}</div>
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
      className={cn("flex w-full max-w-xs flex-col gap-0.5", className)}
    >
      {renderNodes(nodes, 0)}
    </div>
  )
}

export { TreeView }
export type { TreeNode }
