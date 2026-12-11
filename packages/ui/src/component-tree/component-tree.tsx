import * as React from "react"
import {
  ChevronRightIcon as CaretRight,
  CodeIcon as Code,
  SearchIcon as MagnifyingGlass,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { componentTreeVariants, type ComponentTreeVariantProps } from "./component-tree.variants"
import type { ComponentTreeNode, ComponentTreeProps } from "./component-tree.types"

interface FlatRow { node: ComponentTreeNode; depth: number; hasChildren: boolean }
function collectParentIds(list: ComponentTreeNode[]): string[] {
  const ids: string[] = []
  for (const n of list) {
    if (n.children?.length) ids.push(n.id)
    if (n.children) ids.push(...collectParentIds(n.children))
  }
  return ids
}
function filterNodes(list: ComponentTreeNode[], q: string): ComponentTreeNode[] {
  if (!q) return list
  const needle = q.toLowerCase()
  const out: ComponentTreeNode[] = []
  for (const n of list) {
    const kids = n.children ? filterNodes(n.children, q) : []
    if (n.name.toLowerCase().includes(needle) || (n.filePath ?? "").toLowerCase().includes(needle) || kids.length > 0) {
      out.push({ ...n, children: kids.length ? kids : n.children })
    }
  }
  return out
}

function ComponentTree({
  title = "Components",
  nodes = [],
  emptyLabel = "No components to inspect.",
  searchPlaceholder = "Filter components…",
  defaultExpandedIds,
  selectedId,
  showRenderCount = true,
  onSelectNode,
  className,
  variant,
  size = "md",
  ...props
}: ComponentTreeProps & ComponentTreeVariantProps) {
  const [query, setQuery] = React.useState("")
  const [selected, setSelected] = React.useState<string | undefined>(selectedId)
  const [openMap, setOpenMap] = React.useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {}
    const ids = defaultExpandedIds ?? nodes.filter((n) => n.children?.length).map((n) => n.id)
    for (const id of ids) init[id] = true
    return init
  })
  const rootRef = React.useRef<HTMLDivElement>(null)
  const filtered = React.useMemo(() => filterNodes(nodes, query.trim()), [nodes, query])
  const rows = React.useMemo(() => {
    const out: FlatRow[] = []
    const walk = (list: ComponentTreeNode[], depth: number) => {
      for (const node of list) {
        const hasChildren = !!(node.children && node.children.length)
        out.push({ node, depth, hasChildren })
        const open = query.trim() ? true : (openMap[node.id] ?? false)
        if (hasChildren && open) walk(node.children ?? [], depth + 1)
      }
    }
    walk(filtered, 0)
    return out
  }, [filtered, openMap, query])

  function isOpen(id: string) { return query.trim() ? true : (openMap[id] ?? false) }
  function toggle(node: ComponentTreeNode) {
    if (node.children?.length) setOpenMap((m) => ({ ...m, [node.id]: !(m[node.id] ?? false) }))
  }
  function expandAll() {
    const init: Record<string, boolean> = {}
    for (const id of collectParentIds(nodes)) init[id] = true
    setOpenMap(init)
  }
  function onKeyDown(e: React.KeyboardEvent) {
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) return
    const target = (e.target as HTMLElement).closest<HTMLElement>("[data-tree-row]")
    if (!target || !rootRef.current) return
    const els = Array.from(rootRef.current.querySelectorAll<HTMLElement>("[data-tree-row]"))
    const idx = els.indexOf(target)
    const row = rows[idx]
    if (idx < 0 || !row) return
    e.preventDefault()
    if (e.key === "ArrowDown") els[idx + 1]?.focus()
    else if (e.key === "ArrowUp") els[idx - 1]?.focus()
    else if (e.key === "ArrowRight") {
      if (row.hasChildren && !isOpen(row.node.id)) toggle(row.node)
      else els[idx + 1]?.focus()
    } else if (e.key === "ArrowLeft") {
      if (row.hasChildren && isOpen(row.node.id) && !query.trim()) toggle(row.node)
      else {
        for (let i = idx - 1; i >= 0; i--) {
          if ((rows[i]?.depth ?? 0) === row.depth - 1) { els[i]?.focus(); break }
        }
      }
    }
  }

  return (
    <div data-slot="component-tree" className={cn(componentTreeVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center gap-2 px-4 pt-3.5">
        <Code size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
        <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</span>
        <Button type="button" variant="ghost" size="sm" className="min-h-11 px-3" onClick={expandAll}>Expand all</Button>
        <Button type="button" variant="ghost" size="sm" className="min-h-11 px-3" onClick={() => setOpenMap({})}>Collapse</Button>
      </div>
      <div className="px-4">
        <div className="relative">
          <MagnifyingGlass size={14} weight="light" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={searchPlaceholder} aria-label="Filter components" className="pl-8" />
        </div>
      </div>
      <div className="px-3">
        <div ref={rootRef} role="tree" aria-label={`${title} tree`} onKeyDown={onKeyDown} className="s02-list-in max-h-72 overflow-auto overscroll-contain rounded-lg border border-border/35 bg-background/60 p-1.5">
          {rows.length === 0 ? (
            <p className="px-2 py-3 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
          ) : (
            rows.map(({ node, depth, hasChildren }) => {
              const open = isOpen(node.id)
              const isSelected = selected === node.id
              return (
                <button
                  key={node.id}
                  type="button"
                  role="treeitem"
                  aria-selected={isSelected}
                  aria-expanded={hasChildren ? open : undefined}
                  data-open={hasChildren && open ? true : undefined}
                  data-tree-row=""
                  data-depth={depth}
                  onClick={() => { setSelected(node.id); onSelectNode?.(node); toggle(node) }}
                  style={{ paddingLeft: `${depth * 16 + 6}px` }}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-1.5 rounded-md py-2.5 pr-2 text-left transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/80 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent active:scale-[0.995] motion-reduce:transition-none",
                    isSelected && "bg-accent text-accent-foreground",
                  )}
                >
                  {hasChildren ? (
                    <span className={cn("inline-flex shrink-0 transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none", open && "rotate-90")}>
                      <CaretRight size={13} weight="light" aria-hidden="true" className="text-muted-foreground" />
                    </span>
                  ) : <span aria-hidden="true" className="w-[13px] shrink-0" />}
                  <span className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-foreground">{node.name}</span>
                  {node.filePath ? <span className="hidden max-w-[35%] shrink-0 truncate font-dotmatrix text-xs text-muted-foreground min-[420px]:block">{node.filePath}</span> : null}
                  {typeof node.propsCount === "number" ? (
                    <Badge variant="outline" className="shrink-0 font-dotmatrix text-xs">{node.propsCount} PROPS</Badge>
                  ) : null}
                  {showRenderCount && typeof node.renderCount === "number" ? (
                    <span className="shrink-0 font-dotmatrix text-xs text-rx-sky">×{node.renderCount}</span>
                  ) : null}
                </button>
              )
            })
          )}
        </div>
      </div>
      <p aria-live="polite" className="px-4 pb-3.5 font-dotmatrix text-xs text-muted-foreground">
        <span key={selected ?? "none"} className="s02-overlay-in inline-block">{selected ? `SELECTED / ${selected}` : "NO COMPONENT SELECTED"}</span>
      </p>
    </div>
  )
}

export { ComponentTree }
