import * as React from "react"
import { Folder } from "@phosphor-icons/react"

import { useLongPress } from "@kumi/hooks"
import { FileIcon } from "../file-icon/file-icon"
import { ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface FileNode {
  name: string
  type: "file" | "folder"
  children?: FileNode[]
}

interface FileExplorerRowProps {
  node: FileNode
  path: string
  depth: number
  isOpen: boolean
  isSelected: boolean
  onSelect: (path: string, node: FileNode) => void
  onLongPress?: (path: string, node: FileNode) => void
}

function FileExplorerRow({
  node,
  path,
  depth,
  isOpen,
  isSelected,
  onSelect,
  onLongPress,
}: FileExplorerRowProps) {
  const longPress = useLongPress({
    onLongPress: onLongPress ? () => onLongPress(path, node) : undefined,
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
      aria-expanded={node.type === "folder" ? isOpen : undefined}
      aria-current={isSelected ? "true" : undefined}
      data-holding={longPress.pressing || undefined}
      onClick={() => onSelect(path, node)}
      {...longPress.handlers}
      onKeyDown={handleKeyDown}
      className={cn(
        "relative flex min-h-11 w-full items-center gap-2 overflow-hidden rounded-lg px-2 py-1.5 text-left text-sm outline-none transition-[background-color,color,transform] duration-[120ms] ease-[var(--ease-snappy)] focus-visible:ring-2 focus-visible:ring-ring/50 active:scale-[0.98] active:bg-accent motion-reduce:transition-none motion-reduce:active:scale-100",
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
              "size-3.5 transition-transform duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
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
      <span
        aria-hidden
        data-slot="file-explorer-hold"
        className="absolute bottom-0 left-2 h-0.5 rounded-full bg-brand transition-[width] ease-linear motion-reduce:transition-none"
        style={{
          width: longPress.pressing ? "calc(100% - 1rem)" : "0%",
          transitionDuration: longPress.pressing ? `${longPress.threshold}ms` : "120ms",
        }}
      />
    </button>
  )
}

function FileExplorer({
  tree,
  defaultExpanded = [],
  selected,
  defaultSelected,
  onSelect,
  onLongPress,
  className,
}: {
  tree: FileNode[]
  defaultExpanded?: string[]
  selected?: string
  defaultSelected?: string
  onSelect?: (path: string, node: FileNode) => void
  /** Shortcut fired by holding a row (500ms) or Shift+F10 / ContextMenu on the focused row.
   *  The row button itself (Enter/Space) remains the visible equivalent activation. */
  onLongPress?: (path: string, node: FileNode) => void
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
          <FileExplorerRow
            node={node}
            path={path}
            depth={depth}
            isOpen={isOpen}
            isSelected={isSelected}
            onSelect={select}
            onLongPress={onLongPress}
          />
          {node.type === "folder" && node.children ? (
            <div
              role="group"
              inert={!isOpen}
              data-open={isOpen || undefined}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                isOpen
                  ? "opacity-100 [grid-template-rows:1fr] [visibility:visible]"
                  : "pointer-events-none opacity-0 [grid-template-rows:0fr] [visibility:hidden]",
              )}
            >
              <div className="min-h-0 overflow-hidden">{renderNodes(node.children, path, depth + 1)}</div>
            </div>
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
      className={cn("flex w-full max-w-xs flex-col gap-0.5 overflow-x-auto overscroll-contain", className)}
    >
      {renderNodes(tree, "", 0)}
    </div>
  )
}

export { FileExplorer }
export type { FileNode }
