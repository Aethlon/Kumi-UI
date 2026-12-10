"use client"

import { useMemo, useState } from "react"
import { CaretRight } from "@phosphor-icons/react"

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
  "rounded-md px-2 py-1 text-xs font-normal text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"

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
    <div data-slot="tree-table" className={cn(treeTableVariants({ variant }), className)} {...props}>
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
                <TableRow key={node.id} data-depth={depth}>
                  {columns.map((column, index) => (
                    <TableCell
                      key={column.key}
                      data-align={column.align === "right" ? "right" : undefined}
                      className={cn(column.align === "center" && "text-center", index !== 0 && "whitespace-nowrap")}
                    >
                      {index === 0 ? (
                        <span className="inline-flex items-center gap-1.5" style={{ paddingLeft: depth * 24 }}>
                          {hasChildren ? (
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              aria-label={`${isExpanded ? (labels?.collapse ?? "Collapse") : (labels?.expand ?? "Expand")} ${typeof node.label === "string" ? node.label : node.id}`}
                              onClick={() => toggle(node.id)}
                              className="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"
                            >
                              <CaretRight
                                size={14}
                                weight="light"
                                aria-hidden
                                className={cn(
                                  "transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                                  isExpanded && "rotate-90",
                                )}
                              />
                            </button>
                          ) : (
                            <span aria-hidden="true" className="inline-block size-6 shrink-0" />
                          )}
                          <span className="text-foreground">{node.label}</span>
                          {hasChildren ? (
                            <Badge variant="secondary" className="font-dotmatrix">
                              {node.children?.length}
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
