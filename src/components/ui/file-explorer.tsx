import * as React from "react"
import { Folder } from "@phosphor-icons/react"

import { FileIcon } from "@/components/ui/file-icon"
import { ChevronRightIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

interface FileNode {
  name: string
  type: "file" | "folder"
  children?: FileNode[]
}

function FileExplorer({
  tree,
  defaultExpanded = [],
  selected,
  defaultSelected,
  onSelect,
  className,
}: {
  tree: FileNode[]
  defaultExpanded?: string[]
  selected?: string
  defaultSelected?: string
  onSelect?: (path: string, node: FileNode) => void
  className?: string
}) {
  const [expanded, setExpanded] = React.useState<Set<string>>(
    () => new Set(defaultExpanded),
  )
  const [internalSelected, setInternalSelected] = React.useState(defaultSelected)
  const current = selected ?? internalSelected

  function toggle(path: string) {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(path)) next.delete(path)
      else next.add(path)
      return next
    })
  }

  function select(path: string, node: FileNode) {
    if (selected === undefined) setInternalSelected(path)
    onSelect?.(path, node)
    if (node.type === "folder") toggle(path)
  }

  function renderNodes(nodes: FileNode[], parentPath: string, depth: number) {
    return nodes.map((node) => {
      const path = parentPath ? `${parentPath}/${node.name}` : node.name
      const isOpen = expanded.has(path)
      const isSelected = path === current
      return (
        <div key={path}>
          <button
            type="button"
            aria-expanded={node.type === "folder" ? isOpen : undefined}
            aria-current={isSelected ? "true" : undefined}
            onClick={() => select(path, node)}
            className={cn(
              "flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-sm outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-2 focus-visible:ring-ring/50",
              isSelected
                ? "bg-muted font-normal text-foreground"
                : "font-normal text-muted-foreground hover:bg-muted/60 hover:text-foreground",
            )}
            style={{ paddingLeft: `${depth * 14 + 8}px` }}
          >
            {node.type === "folder" ? (
              <span className="inline-flex w-4 shrink-0 items-center justify-center">
                <ChevronRightIcon
                  className={cn(
                    "size-3.5 transition-transform duration-300 ease-[var(--ease-smooth)]",
                    isOpen && "rotate-90",
                  )}
                />
              </span>
            ) : (
              <span className="w-4 shrink-0" aria-hidden />
            )}
            {node.type === "folder" ? (
              <Folder size={16} weight="light" className="shrink-0 text-muted-foreground" />
            ) : (
              <FileIcon filename={node.name} />
            )}
            <span className="min-w-0 flex-1 truncate">{node.name}</span>
          </button>
          {node.type === "folder" && isOpen && node.children ? (
            <div>{renderNodes(node.children, path, depth + 1)}</div>
          ) : null}
        </div>
      )
    })
  }

  return (
    <div
      data-slot="file-explorer"
      role="tree"
      aria-label="Files"
      className={cn("flex w-full max-w-xs flex-col gap-0.5", className)}
    >
      {renderNodes(tree, "", 0)}
    </div>
  )
}

export { FileExplorer }
export type { FileNode }
