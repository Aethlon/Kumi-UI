import * as React from "react"
import { ChevronRightIcon as CaretRight } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { treeNavVariants, type TreeNavVariantProps } from "./tree-nav.variants"
import type { TreeNavNode, TreeNavProps } from "./tree-nav.types"

interface FlatRow {
  node: TreeNavNode
  depth: number
  hasChildren: boolean
  expanded: boolean
}

function firstBranchId(nodes: TreeNavNode[]): string[] {
  const first = nodes.find((node) => node.children?.length)
  return first ? [first.id] : []
}

function flatten(nodes: TreeNavNode[], expandedSet: Set<string>, depth = 0): FlatRow[] {
  const rows: FlatRow[] = []
  for (const node of nodes) {
    const hasChildren = Boolean(node.children?.length)
    const expanded = hasChildren && expandedSet.has(node.id)
    rows.push({ node, depth, hasChildren, expanded })
    if (expanded) rows.push(...flatten(node.children ?? [], expandedSet, depth + 1))
  }
  return rows
}

/* Expandable navigation tree with basic tree keyboard support:
   ↑/↓ move between visible rows, → expands (or steps into a branch),
   ← collapses (or steps to the parent), Home/End jump to the ends.
   Roving tabindex keeps a single tab stop. Controlled or uncontrolled
   via expandedIds/selectedId pairs. */
function TreeNav({
  nodes,
  expandedIds,
  defaultExpandedIds,
  onExpandedChange,
  selectedId,
  defaultSelectedId = null,
  onSelect,
  label = "Navigation tree",
  disabled = false,
  variant,
  size,
  id,
  className,
}: TreeNavProps & TreeNavVariantProps) {
  const [internalExpanded, setInternalExpanded] = React.useState<string[]>(
    () => defaultExpandedIds ?? firstBranchId(nodes),
  )
  const [internalSelected, setInternalSelected] = React.useState<string | null>(defaultSelectedId)
  const [focusedId, setFocusedId] = React.useState<string | null>(null)
  const rootRef = React.useRef<HTMLDivElement>(null)

  const expandedList = expandedIds ?? internalExpanded
  const expandedSet = React.useMemo(() => new Set(expandedList), [expandedList])
  const selected = selectedId ?? internalSelected
  const flat = React.useMemo(() => flatten(nodes, expandedSet), [nodes, expandedSet])
  const focusTargetId = flat.some((row) => row.node.id === focusedId)
    ? focusedId
    : (flat[0]?.node.id ?? null)

  function setExpanded(next: string[]) {
    if (expandedIds === undefined) setInternalExpanded(next)
    onExpandedChange?.(next)
  }

  function toggleBranch(node: TreeNavNode) {
    const next = expandedSet.has(node.id)
      ? expandedList.filter((branchId) => branchId !== node.id)
      : [...expandedList, node.id]
    setExpanded(next)
  }

  function activate(node: TreeNavNode) {
    if (selectedId === undefined) setInternalSelected(node.id)
    if (node.children?.length) toggleBranch(node)
    onSelect?.(node)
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
    const { node, depth, hasChildren, expanded } = row
    const isSelected = selected === node.id
    return (
      <button
        key={node.id}
        type="button"
        role="treeitem"
        data-tree-item=""
        data-tree-id={node.id}
        data-depth={depth}
        aria-expanded={hasChildren ? expanded : undefined}
        aria-selected={isSelected}
        aria-disabled={node.disabled || undefined}
        data-selected={isSelected || undefined}
        data-expanded={hasChildren ? expanded || undefined : undefined}
        disabled={disabled || node.disabled}
        tabIndex={focusTargetId === node.id ? 0 : -1}
        onClick={() => activate(node)}
        onFocus={() => setFocusedId(node.id)}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
        className={cn(
          "flex min-h-11 w-full min-w-0 touch-manipulation items-center gap-1.5 rounded-lg py-1.5 pr-2 text-left font-normal text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent/80 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] active:bg-accent disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none motion-reduce:active:scale-100",
          isSelected && "bg-accent text-foreground",
        )}
      >
        <span
          aria-hidden
          data-slot="tree-nav-selection-indicator"
          className={cn(
            "h-5 w-0.5 shrink-0 rounded-full bg-brand transition-opacity duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            isSelected ? "opacity-100" : "opacity-0",
          )}
        />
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
        <span className="min-w-0 flex-1 truncate">{node.label}</span>
        {node.badge ? (
          <span aria-hidden className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
            {node.badge}
          </span>
        ) : null}
      </button>
    )
  }

  function renderNodes(list: TreeNavNode[], depth: number): React.ReactNode[] {
    return list.flatMap((node) => {
      const row = flat.find((item) => item.node.id === node.id)
      if (!row || row.depth !== depth) return []
      const rows: React.ReactNode[] = [renderRow(row)]
      if (row.expanded && node.children?.length) {
        rows.push(
          <div key={`${node.id}-group`} role="group" data-open="" className="s02-list-in">
            {renderNodes(node.children, depth + 1)}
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
      data-slot="tree-nav"
      id={id}
      onKeyDown={handleKeyDown}
      className={cn(treeNavVariants({ variant, size }), className)}
    >
      {nodes.length ? (
        renderNodes(nodes, 0)
      ) : (
        <p className="px-2 py-1.5 font-normal text-muted-foreground">No items</p>
      )}
    </div>
  )
}

export { TreeNav }
