import * as React from "react"
import {
  ChevronRightIcon as CaretRight,
  FileIcon as File,
  FileCodeIcon as FileCode,
  FileTextIcon as FileText,
  FolderIcon as Folder,
  FolderOpenIcon as FolderOpen,
  ImageIcon as Image,
  type IconComponent as PhosphorIcon,
} from "@kumi/icons"

import { useLongPress } from "@kumi/hooks"
import { cn } from "@kumi/utils"
import { fileTreeNavVariants, type FileTreeNavVariantProps } from "./file-tree-nav.variants"
import type { FileTreeKind, FileTreeNode, FileTreeNavProps } from "./file-tree-nav.types"

interface FlatRow {
  node: FileTreeNode
  depth: number
  hasChildren: boolean
  expanded: boolean
}

function firstBranchId(nodes: FileTreeNode[]): string[] {
  const first = nodes.find((node) => node.children?.length)
  return first ? [first.id] : []
}

function flatten(nodes: FileTreeNode[], expandedSet: Set<string>, depth = 0): FlatRow[] {
  const rows: FlatRow[] = []
  for (const node of nodes) {
    const hasChildren = Boolean(node.children?.length)
    const expanded = hasChildren && expandedSet.has(node.id)
    rows.push({ node, depth, hasChildren, expanded })
    if (expanded) rows.push(...flatten(node.children ?? [], expandedSet, depth + 1))
  }
  return rows
}

function kindIcon(kind: FileTreeKind | undefined, expanded: boolean): PhosphorIcon {
  switch (kind) {
    case "folder":
      return expanded ? FolderOpen : Folder
    case "image":
      return Image
    case "doc":
      return FileText
    case "code":
      return FileCode
    default:
      return File
  }
}

interface FileTreeNavRowProps {
  row: FlatRow
  isActive: boolean
  tabIndex: number
  disabled: boolean
  onActivate: (node: FileTreeNode) => void
  onFocusRow: (id: string) => void
  onLongPress?: (node: FileTreeNode) => void
}

function FileTreeNavRow({ row, isActive, tabIndex, disabled, onActivate, onFocusRow, onLongPress }: FileTreeNavRowProps) {
  const { node, depth, hasChildren, expanded } = row
  const kind: FileTreeKind = node.kind ?? (hasChildren ? "folder" : "file")
  const KindIcon = kindIcon(kind, expanded)
  const longPress = useLongPress({
    onLongPress: onLongPress ? () => onLongPress(node) : undefined,
    disabled: !onLongPress || disabled || node.disabled,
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
      data-tree-item=""
      data-tree-id={node.id}
      data-depth={depth}
      data-kind={kind}
      data-holding={longPress.pressing || undefined}
      aria-expanded={hasChildren ? expanded : undefined}
      aria-selected={isActive}
      aria-current={isActive ? "true" : undefined}
      aria-disabled={node.disabled || undefined}
      disabled={disabled || node.disabled}
      tabIndex={tabIndex}
      onClick={() => onActivate(node)}
      onFocus={() => onFocusRow(node.id)}
      {...longPress.handlers}
      onKeyDown={handleKeyDown}
      style={{ paddingLeft: `${depth * 16 + 8}px` }}
      className={cn(
        "relative flex min-h-11 w-full min-w-0 items-center gap-1.5 overflow-hidden rounded-lg py-1.5 pr-2 text-left font-normal text-muted-foreground transition-[background-color,color,transform] duration-[120ms] ease-[var(--ease-snappy)] hover:bg-accent/80 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] active:bg-accent disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none motion-reduce:active:scale-100",
        isActive && "bg-accent text-foreground",
      )}
    >
      {hasChildren ? (
        <CaretRight
          size={16}
          weight="light"
          aria-hidden
          className="shrink-0 transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
          style={{ transform: expanded ? "rotate(90deg)" : "rotate(0deg)" }}
        />
      ) : (
        <span aria-hidden className="w-4 shrink-0" />
      )}
      <KindIcon
        size={16}
        weight="light"
        aria-hidden
        className={cn("shrink-0 transition-colors duration-150 ease-[var(--ease-snappy)]", isActive ? "text-brand" : "text-muted-foreground")}
      />
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-1.5 left-0 w-0.5 rounded-full transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          isActive ? "bg-brand" : "bg-transparent",
        )}
      />
      <span className="min-w-0 flex-1 truncate">{node.label}</span>
      {node.count !== undefined ? (
        <span key={node.count} aria-hidden className="s02-pop-in shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums motion-reduce:animate-none">
          {node.count}
        </span>
      ) : null}
      {kind !== "folder" && kind !== "file" ? (
        <span aria-hidden className="hidden shrink-0 font-dotmatrix text-xs text-muted-foreground min-[420px]:inline">
          {kind.toUpperCase()}
        </span>
      ) : null}
      <span
        aria-hidden
        data-slot="file-tree-nav-hold"
        className="absolute bottom-0 left-2 h-0.5 rounded-full bg-brand transition-[width] ease-linear motion-reduce:transition-none"
        style={{
          width: longPress.pressing ? "calc(100% - 1rem)" : "0%",
          transitionDuration: longPress.pressing ? `${longPress.threshold}ms` : "120ms",
        }}
      />
    </button>
  )
}

/* Mixed file/folder tree: per-kind Phosphor glyphs, an active-file
   highlight, folder counts in dotmatrix, and basic tree keyboard
   support (↑/↓ move, → expand/step in, ← collapse/step to parent,
   Home/End jump) with roving tabindex. */
function FileTreeNav({
  nodes,
  expandedIds,
  defaultExpandedIds,
  onExpandedChange,
  activeId,
  defaultActiveId = null,
  onActiveChange,
  onLongPress,
  label = "Files",
  disabled = false,
  variant,
  size,
  id,
  className,
}: FileTreeNavProps & FileTreeNavVariantProps) {
  const [internalExpanded, setInternalExpanded] = React.useState<string[]>(
    () => defaultExpandedIds ?? firstBranchId(nodes),
  )
  const [internalActive, setInternalActive] = React.useState<string | null>(defaultActiveId)
  const [focusedId, setFocusedId] = React.useState<string | null>(null)
  const rootRef = React.useRef<HTMLDivElement>(null)

  const expandedList = expandedIds ?? internalExpanded
  const expandedSet = React.useMemo(() => new Set(expandedList), [expandedList])
  const active = activeId ?? internalActive
  const flat = React.useMemo(() => flatten(nodes, expandedSet), [nodes, expandedSet])
  const focusTargetId = flat.some((row) => row.node.id === focusedId)
    ? focusedId
    : (flat[0]?.node.id ?? null)

  function setExpanded(next: string[]) {
    if (expandedIds === undefined) setInternalExpanded(next)
    onExpandedChange?.(next)
  }

  function toggleBranch(node: FileTreeNode) {
    const next = expandedSet.has(node.id)
      ? expandedList.filter((branchId) => branchId !== node.id)
      : [...expandedList, node.id]
    setExpanded(next)
  }

  function activate(node: FileTreeNode) {
    if (activeId === undefined) setInternalActive(node.id)
    if (node.children?.length) toggleBranch(node)
    onActiveChange?.(node)
  }

  function focusRow(rowId: string) {
    setFocusedId(rowId)
    const root = rootRef.current
    if (!root) return
    for (const el of Array.from(root.querySelectorAll<HTMLElement>("[data-tree-item]"))) {
      if (el.dataset.treeId === rowId) {
        el.focus()
        return
      }
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const target = (event.target as HTMLElement).closest<HTMLElement>("[data-tree-item]")
    if (!target) return
    const index = flat.findIndex((row) => row.node.id === target.dataset.treeId)
    if (index < 0) return
    const row = flat[index]
    const key = event.key

    if (key === "ArrowDown" && flat[index + 1]) {
      event.preventDefault()
      focusRow(flat[index + 1]!.node.id)
    } else if (key === "ArrowUp" && flat[index - 1]) {
      event.preventDefault()
      focusRow(flat[index - 1]!.node.id)
    } else if (key === "Home" && flat[0]) {
      event.preventDefault()
      focusRow(flat[0].node.id)
    } else if (key === "End" && flat[flat.length - 1]) {
      event.preventDefault()
      focusRow(flat[flat.length - 1]!.node.id)
    } else if (key === "ArrowRight" && row.hasChildren) {
      event.preventDefault()
      if (!row.expanded) toggleBranch(row.node)
      else if (flat[index + 1]) focusRow(flat[index + 1]!.node.id)
    } else if (key === "ArrowLeft" && row.hasChildren && row.expanded) {
      event.preventDefault()
      toggleBranch(row.node)
    } else if (key === "ArrowLeft") {
      event.preventDefault()
      for (let i = index - 1; i >= 0; i -= 1) {
        if (flat[i]!.depth < row.depth) {
          focusRow(flat[i]!.node.id)
          break
        }
      }
    }
  }

  function renderRow(row: FlatRow) {
    return (
      <FileTreeNavRow
        key={row.node.id}
        row={row}
        isActive={active === row.node.id}
        tabIndex={focusTargetId === row.node.id ? 0 : -1}
        disabled={disabled}
        onActivate={activate}
        onFocusRow={setFocusedId}
        onLongPress={onLongPress}
      />
    )
  }

  function renderNodes(list: FileTreeNode[], depth: number): React.ReactNode[] {
    return list.flatMap((node) => {
      const row = flat.find((item) => item.node.id === node.id)
      if (!row || row.depth !== depth) return []
      const rows: React.ReactNode[] = [renderRow(row)]
      if (node.children?.length) {
        rows.push(
          <div
            key={`${node.id}-group`}
            role="group"
            data-slot="file-tree-nav-group"
            data-open={row.expanded || undefined}
            aria-hidden={!row.expanded}
            inert={!row.expanded}
            className="grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{
              gridTemplateRows: row.expanded ? "1fr" : "0fr",
              opacity: row.expanded ? 1 : 0,
            }}
          >
            <div className="s02-list-in min-h-0 overflow-hidden">
              {renderNodes(node.children, depth + 1)}
            </div>
          </div>,
        )
      }
      return rows
    })
  }

  return (
    <div
      ref={rootRef}
      role="tree"
      aria-label={label}
      aria-disabled={disabled || undefined}
      data-slot="file-tree-nav"
      id={id}
      onKeyDown={handleKeyDown}
      className={cn(fileTreeNavVariants({ variant, size }), "max-w-full overflow-x-auto overscroll-contain", className)}
    >
      {nodes.length ? (
        renderNodes(nodes, 0)
      ) : (
        <p className="px-2 py-1.5 font-normal text-muted-foreground">No files</p>
      )}
    </div>
  )
}

export { FileTreeNav }
