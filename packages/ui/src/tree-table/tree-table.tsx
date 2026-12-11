"use client"

import { useMemo, useState } from "react"
import { ChevronRightIcon as CaretRight } from "@kumi/icons"

import { useLongPress } from "@kumi/hooks"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../table/table"
import { treeTableVariants, type TreeTableVariantProps } from "./tree-table.variants"
import type { TreeTableNode, TreeTableProps } from "./tree-table.types"

interface FlatNode {
  node: TreeTableNode
  depth: number
  hasChildren: boolean
}

function collectExpandable(nodes: TreeTableNode[], out = new Set<string>()) {
  for (const node of nodes) {
    if (node.children?.length) {
      out.add(node.id)
      collectExpandable(node.children, out)
    }
  }
  return out
}

const toolbarButtonClass =
  "min-h-11 rounded-md px-2 py-1 text-xs font-normal text-muted-foreground transition-[background-color,color,transform] duration-[120ms] ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 sm:min-h-8"

function collectSubtreeIds(node: TreeTableNode, out = new Set<string>()) {
  if (node.children?.length) {
    out.add(node.id)
    for (const child of node.children) collectSubtreeIds(child, out)
  }
  return out
}

interface TreeTableToggleProps {
  node: TreeTableNode
  isExpanded: boolean
  expandLabel: string
  collapseLabel: string
  onToggle: (id: string) => void
  onExpandSubtree: (ids: string[]) => void
}

function TreeTableToggle({ node, isExpanded, expandLabel, collapseLabel, onToggle, onExpandSubtree }: TreeTableToggleProps) {
  const label = typeof node.label === "string" ? node.label : node.id
  const longPress = useLongPress({
    onLongPress: () => onExpandSubtree([...collectSubtreeIds(node)]),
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
      aria-expanded={isExpanded}
      aria-label={`${isExpanded ? collapseLabel : expandLabel} ${label}`}
      data-holding={longPress.pressing || undefined}
      onClick={() => onToggle(node.id)}
      {...longPress.handlers}
      onKeyDown={handleKeyDown}
      className="relative inline-flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-md text-muted-foreground transition-[background-color,color,transform] duration-[120ms] ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 sm:size-6"
    >
      <CaretRight
        size={14}
        weight="light"
        aria-hidden
        className={cn(
          "transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          isExpanded && "rotate-90",
        )}
      />
      <span
        aria-hidden
        data-slot="tree-table-hold"
        className="absolute bottom-0 left-1 h-0.5 rounded-full bg-brand transition-[width] ease-linear motion-reduce:transition-none"
        style={{
          width: longPress.pressing ? "calc(100% - 0.5rem)" : "0%",
          transitionDuration: longPress.pressing ? `${longPress.threshold}ms` : "120ms",
        }}
      />
    </button>
  )
}

/**
 * TreeTable — hierarchical rows with expand/collapse toggles, depth indent
 * and optional Expand all / Collapse all controls. Expansion works
 * uncontrolled (`defaultExpandedIds`) or controlled (`expandedIds` +
 * `onExpandedChange`).
 */
function TreeTable({
  className,
  variant,
  columns = [],
  nodes = [],
  defaultExpandedIds = [],
  expandedIds,
  onExpandedChange,
  showExpandAll = true,
  caption,
  labels,
  emptyMessage,
  ...props
}: TreeTableProps & TreeTableVariantProps) {
  const [internalExpanded, setInternalExpanded] = useState<string[]>(defaultExpandedIds)
  const expanded = expandedIds ?? internalExpanded
  const expandedSet = useMemo(() => new Set(expanded), [expanded])
  const allExpandable = useMemo(() => collectExpandable(nodes), [nodes])

  const applyExpanded = (ids: string[]) => {
    setInternalExpanded(ids)
    onExpandedChange?.(ids)
  }

  const toggle = (id: string) => {
    applyExpanded(expandedSet.has(id) ? expanded.filter((current) => current !== id) : [...expanded, id])
  }

  const expandSubtree = (ids: string[]) => {
    applyExpanded([...new Set([...expanded, ...ids])])
  }

  const flat = useMemo(() => {
    const out: FlatNode[] = []
    const walk = (list: TreeTableNode[], depth: number) => {
      for (const node of list) {
        const hasChildren = Boolean(node.children?.length)
        out.push({ node, depth, hasChildren })
        if (hasChildren && expandedSet.has(node.id)) walk(node.children ?? [], depth + 1)
      }
    }
    walk(nodes, 0)
    return out
  }, [nodes, expandedSet])

  return (
    <div data-slot="tree-table" className={cn(treeTableVariants({ variant }), "max-w-full", className)} {...props}>
      {showExpandAll && allExpandable.size > 0 ? (
        <div className="flex items-center justify-end gap-1 border-b border-border/35 px-3 py-1.5">
          <button type="button" className={toolbarButtonClass} onClick={() => applyExpanded([...allExpandable])}>
            {labels?.expandAll ?? "Expand all"}
          </button>
          <button type="button" className={toolbarButtonClass} onClick={() => applyExpanded([])}>
            {labels?.collapseAll ?? "Collapse all"}
          </button>
        </div>
      ) : null}
      <Table>
        {caption ? <TableCaption>{caption}</TableCaption> : null}
        <TableHeader>
          <TableRow>
            {columns.map((column) => (
              <TableHead key={column.key} data-align={column.align === "right" ? "right" : undefined} className={column.align === "center" ? "text-center" : undefined}>
                {column.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {flat.length === 0 ? (
            <TableRow>
              <TableCell colSpan={Math.max(columns.length, 1)}>{emptyMessage ?? "No rows."}</TableCell>
            </TableRow>
          ) : (
            flat.map(({ node, depth, hasChildren }) => {
              const isExpanded = expandedSet.has(node.id)
              return (
                <TableRow key={node.id} data-depth={depth} className="s02-overlay-in motion-reduce:animate-none">
                  {columns.map((column, index) => (
                    <TableCell
                      key={column.key}
                      data-align={column.align === "right" ? "right" : undefined}
                      className={cn(column.align === "center" && "text-center", index !== 0 && "whitespace-nowrap")}
                    >
                      {index === 0 ? (
                        <span className="inline-flex items-center gap-1.5" style={{ paddingLeft: depth * 24 }}>
                          {hasChildren ? (
                            <TreeTableToggle
                              node={node}
                              isExpanded={isExpanded}
                              expandLabel={labels?.expand ?? "Expand"}
                              collapseLabel={labels?.collapse ?? "Collapse"}
                              onToggle={toggle}
                              onExpandSubtree={expandSubtree}
                            />
                          ) : (
                            <span aria-hidden="true" className="inline-block size-11 shrink-0 sm:size-6" />
                          )}
                          <span className="text-foreground">{node.label}</span>
                          {hasChildren ? (
                            <Badge variant="secondary" className="font-dotmatrix">
                              <span key={node.children?.length} className="s02-pop-in inline-block tabular-nums motion-reduce:animate-none">
                                {node.children?.length}
                              </span>
                            </Badge>
                          ) : null}
                        </span>
                      ) : (
                        node.values?.[column.key] ?? "\u2014"
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              )
            })
          )}
        </TableBody>
      </Table>
    </div>
  )
}

export { TreeTable }
