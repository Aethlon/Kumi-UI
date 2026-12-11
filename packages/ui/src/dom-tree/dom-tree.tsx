import * as React from "react"
import {
  ChevronRightIcon as CaretRight,
  SearchIcon as MagnifyingGlass,
  LayersIcon as Stack,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { domTreeVariants, type DomTreeVariantProps } from "./dom-tree.variants"
import type { DomTreeNode, DomTreeProps } from "./dom-tree.types"

interface FlatRow { node: DomTreeNode; depth: number; hasChildren: boolean }
function collectParentIds(list: DomTreeNode[]): string[] {
  const ids: string[] = []
  for (const n of list) {
    if (n.children?.length) ids.push(n.id)
    if (n.children) ids.push(...collectParentIds(n.children))
  }
  return ids
}
function filterNodes(list: DomTreeNode[], q: string): DomTreeNode[] {
  if (!q) return list
  const needle = q.toLowerCase()
  const out: DomTreeNode[] = []
  for (const n of list) {
    const kids = n.children ? filterNodes(n.children, q) : []
    const attrText = Object.entries(n.attributes ?? {}).map(([k, v]) => `${k}=${v}`).join(" ")
    if (n.tag.toLowerCase().includes(needle) || attrText.toLowerCase().includes(needle) || kids.length > 0) {
      out.push({ ...n, children: kids.length ? kids : n.children })
    }
  }
  return out
}
function findNode(list: DomTreeNode[], id: string | undefined): DomTreeNode | undefined {
  if (!id) return undefined
  for (const n of list) {
    if (n.id === id) return n
    const hit = n.children ? findNode(n.children, id) : undefined
    if (hit) return hit
  }
  return undefined
}

function DomTree({
  title = "DOM",
  nodes = [],
  emptyLabel = "No elements to inspect.",
  searchPlaceholder = "Filter tags or attributes…",
  defaultExpandedIds,
  selectedId,
  onSelectNode,
  className,
  variant,
  size = "md",
  ...props
}: DomTreeProps & DomTreeVariantProps) {
  const [query, setQuery] = React.useState("")
  const [selected, setSelected] = React.useState<string | undefined>(selectedId)
  const [openMap, setOpenMap] = React.useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {}
    const ids = defaultExpandedIds ?? nodes.filter((n) => n.children?.length).map((n) => n.id)
    for (const id of ids) init[id] = true
    return init
  })
  React.useEffect(() => {
    if (selectedId !== undefined) setSelected(selectedId)
  }, [selectedId])
  const rootRef = React.useRef<HTMLDivElement>(null)
  const filtered = React.useMemo(() => filterNodes(nodes, query.trim()), [nodes, query])
  const rows = React.useMemo(() => {
    const out: FlatRow[] = []
    const walk = (list: DomTreeNode[], depth: number) => {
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
  const selectedNode = findNode(nodes, selected)

  function isOpen(id: string) { return query.trim() ? true : (openMap[id] ?? false) }
  function toggle(node: DomTreeNode) {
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
    <div data-slot="dom-tree" className={cn(domTreeVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center gap-2 px-4 pt-3.5">
        <Stack size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
        <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</span>
        <Button type="button" variant="ghost" size="sm" className="min-h-11 sm:min-h-9" onClick={expandAll}>Expand all</Button>
        <Button type="button" variant="ghost" size="sm" className="min-h-11 sm:min-h-9" onClick={() => setOpenMap({})}>Collapse</Button>
      </div>
      <div className="px-4">
        <div className="relative">
          <MagnifyingGlass size={14} weight="light" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={searchPlaceholder} aria-label="Filter DOM nodes" className="pl-8" />
        </div>
      </div>
      <div className="px-3">
        <div ref={rootRef} role="tree" aria-label={`${title} tree`} onKeyDown={onKeyDown} className="max-h-72 overflow-auto overscroll-contain rounded-lg border border-border/35 bg-background/60 p-1.5">
          {rows.length === 0 ? (
            <p className="px-2 py-3 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
          ) : (
            rows.map(({ node, depth, hasChildren }) => {
              const open = isOpen(node.id)
              const isSelected = selected === node.id
              const attrs = Object.entries(node.attributes ?? {}).slice(0, 2)
              return (
                <button
                  key={node.id}
                  type="button"
                  role="treeitem"
                  aria-selected={isSelected}
                  aria-expanded={hasChildren ? open : undefined}
                  data-tree-row=""
                  data-depth={depth}
                  onClick={() => { setSelected(node.id); onSelectNode?.(node); toggle(node) }}
                  style={{ paddingLeft: `${depth * 16 + 6}px` }}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-1.5 rounded-md py-1 pr-2 text-left transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none motion-reduce:transition-none hover:bg-accent/80 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent sm:min-h-9",
                    isSelected && "bg-accent text-accent-foreground",
                  )}
                >
                  {hasChildren ? (
                    <CaretRight size={13} weight="light" aria-hidden="true" className={cn("shrink-0 text-muted-foreground transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none", open && "rotate-90")} />
                  ) : <span aria-hidden="true" className="w-[13px] shrink-0" />}
                  <span className="min-w-0 flex-1 truncate font-dotmatrix text-xs">
                    <span className="text-rx-sky">&lt;{node.tag}&gt;</span>
                    {attrs.map(([k, v]) => (
                      <span key={k} className="text-muted-foreground"> {k}="{v}"</span>
                    ))}
                    {node.text ? <span className="text-foreground/80"> {node.text}</span> : null}
                  </span>
                </button>
              )
            })
          )}
        </div>
      </div>
      <div className="px-4 pb-3.5">
        {selectedNode ? (
          <div key={selectedNode.id} aria-live="polite" className="rounded-lg border border-border/35 bg-muted/40 px-3 py-2 motion-safe:s02-list-in">
            <p className="font-dotmatrix text-xs text-rx-sky">&lt;{selectedNode.tag}&gt; / {selectedNode.id}</p>
            {Object.entries(selectedNode.attributes ?? {}).length === 0 ? (
              <p className="mt-1 font-dotmatrix text-xs text-muted-foreground">no attributes</p>
            ) : (
              Object.entries(selectedNode.attributes ?? {}).map(([k, v]) => (
                <p key={k} className="mt-0.5 truncate font-dotmatrix text-xs text-muted-foreground">{k}="{v}"</p>
              ))
            )}
          </div>
        ) : (
          <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">NO ELEMENT SELECTED</p>
        )}
      </div>
    </div>
  )
}

export { DomTree }
