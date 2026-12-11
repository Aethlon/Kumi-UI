import * as React from "react"
import {
  ChevronDownIcon as CaretDown,
  DatabaseIcon as Database,
  SearchIcon as MagnifyingGlass,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { stateInspectorVariants, type StateInspectorVariantProps } from "./state-inspector.variants"
import type { StateInspectorNode, StateInspectorProps } from "./state-inspector.types"

interface FlatRow { node: StateInspectorNode; depth: number; hasChildren: boolean }

function formatValue(v: unknown): string {
  if (v === undefined) return "undefined"
  if (v === null) return "null"
  if (typeof v === "string") return `"${v}"`
  if (typeof v === "number" || typeof v === "boolean") return String(v)
  if (Array.isArray(v)) return `[${v.length} items]`
  if (typeof v === "object") return `{${Object.keys(v as Record<string, unknown>).length} keys}`
  return String(v)
}
function valueTone(v: unknown): string {
  if (typeof v === "string") return "text-rx-emerald"
  if (typeof v === "number") return "text-rx-sky"
  if (typeof v === "boolean") return "text-rx-violet"
  if (v === null || v === undefined) return "text-muted-foreground"
  return "text-rx-cyan"
}
function countNodes(nodes: StateInspectorNode[]): number {
  return nodes.reduce((acc, n) => acc + 1 + (n.children ? countNodes(n.children) : 0), 0)
}
function filterNodes(nodes: StateInspectorNode[], q: string): StateInspectorNode[] {
  if (!q) return nodes
  const needle = q.toLowerCase()
  const out: StateInspectorNode[] = []
  for (const n of nodes) {
    const kids = n.children ? filterNodes(n.children, q) : []
    if (n.label.toLowerCase().includes(needle) || kids.length > 0) out.push({ ...n, children: kids.length ? kids : n.children })
  }
  return out
}
function collectIds(nodes: StateInspectorNode[], withChildrenOnly = false): string[] {
  const ids: string[] = []
  for (const n of nodes) {
    if (!withChildrenOnly || (n.children && n.children.length)) ids.push(n.id)
    if (n.children) ids.push(...collectIds(n.children, withChildrenOnly))
  }
  return ids
}

function StateInspector({
  title = "State",
  nodes = [],
  emptyLabel = "No state to inspect.",
  searchPlaceholder = "Filter keys…",
  defaultExpandedIds,
  selectedId,
  onSelectNode,
  className,
  variant,
  size = "md",
  ...props
}: StateInspectorProps & StateInspectorVariantProps) {
  const [query, setQuery] = React.useState("")
  const [selected, setSelected] = React.useState<string | undefined>(selectedId)
  const selectedNodeRef = React.useRef<StateInspectorNode | undefined>(undefined)
  const [openMap, setOpenMap] = React.useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {}
    const ids = defaultExpandedIds ?? nodes.filter((n) => n.children?.length).map((n) => n.id)
    for (const id of ids) init[id] = true
    return init
  })
  const rootRef = React.useRef<HTMLDivElement>(null)

  // Controlled selection follows the prop; internal clicks still own state
  // when `selectedId` is undefined.
  React.useEffect(() => {
    if (selectedId !== undefined) setSelected(selectedId)
  }, [selectedId])

  const filtered = React.useMemo(() => filterNodes(nodes, query.trim()), [nodes, query])
  const rows = React.useMemo(() => {
    const out: FlatRow[] = []
    const walk = (list: StateInspectorNode[], depth: number) => {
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

  function toggle(node: StateInspectorNode) {
    if (node.children?.length) setOpenMap((m) => ({ ...m, [node.id]: !(m[node.id] ?? false) }))
  }
  function select(node: StateInspectorNode) {
    setSelected(node.id)
    selectedNodeRef.current = node
    onSelectNode?.(node)
  }
  function expandAll() {
    const init: Record<string, boolean> = {}
    for (const id of collectIds(nodes, true)) init[id] = true
    setOpenMap(init)
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft"].includes(e.key)) return
    const target = (e.target as HTMLElement).closest<HTMLElement>("[data-tree-row]")
    if (!target || !rootRef.current) return
    const els = Array.from(rootRef.current.querySelectorAll<HTMLElement>("[data-tree-row]"))
    const idx = els.indexOf(target)
    if (idx < 0) return
    const row = rows[idx]
    if (!row) return
    e.preventDefault()
    if (e.key === "ArrowDown") els[idx + 1]?.focus()
    else if (e.key === "ArrowUp") els[idx - 1]?.focus()
    else if (e.key === "ArrowRight") {
      if (row.hasChildren && !(openMap[row.node.id] ?? false) && !query.trim()) toggle(row.node)
      else els[idx + 1]?.focus()
    } else if (e.key === "ArrowLeft") {
      if (row.hasChildren && (openMap[row.node.id] ?? false) && !query.trim()) toggle(row.node)
      else {
        for (let i = idx - 1; i >= 0; i--) {
          if ((rows[i]?.depth ?? 0) === row.depth - 1) { els[i]?.focus(); break }
        }
      }
    }
  }

  const total = countNodes(nodes)
  return (
    <div
      data-slot="state-inspector"
      data-selected={selected}
      className={cn(stateInspectorVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2 px-4 pt-3.5">
        <Database size={16} weight="light" aria-hidden="true" className="shrink-0 text-muted-foreground" />
        <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{title}</span>
        <span className="font-dotmatrix text-xs text-muted-foreground">{total} KEYS</span>
        <Button type="button" variant="ghost" size="sm" onClick={expandAll}>Expand all</Button>
        <Button type="button" variant="ghost" size="sm" onClick={() => setOpenMap({})}>Collapse</Button>
      </div>

      <div className="px-4">
        <div className="relative">
          <MagnifyingGlass size={14} weight="light" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={searchPlaceholder} aria-label="Filter state keys" className="pl-8" />
        </div>
      </div>

      <div className="px-3">
        <div
          ref={rootRef}
          role="tree"
          aria-label={`${title} tree`}
          onKeyDown={onKeyDown}
          className="s02-list-in max-h-72 overflow-auto overscroll-contain rounded-lg border border-border/35 bg-background/60 p-1.5"
        >
          {rows.length === 0 ? (
            <p className="px-2 py-3 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
          ) : (
            rows.map(({ node, depth, hasChildren }) => {
              const open = query.trim() ? true : (openMap[node.id] ?? false)
              const isSelected = selected === node.id
              return (
                <button
                  key={node.id}
                  type="button"
                  role="treeitem"
                  aria-selected={isSelected}
                  aria-expanded={hasChildren ? open : undefined}
                  data-tree-row=""
                  data-depth={depth}
                  onClick={() => { select(node); toggle(node) }}
                  style={{ paddingLeft: `${depth * 16 + 6}px` }}
                  className={cn(
                    "flex min-h-11 w-full items-center gap-1.5 rounded-md py-1 pr-2 text-left transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/80 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent motion-reduce:transition-none",
                    isSelected && "bg-accent text-accent-foreground",
                  )}
                >
                  {hasChildren ? (
                    <CaretDown
                      size={13}
                      weight="light"
                      aria-hidden="true"
                      className={cn(
                        "shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                        open ? "rotate-0" : "-rotate-90",
                      )}
                    />
                  ) : (
                    <span aria-hidden="true" className="w-[13px] shrink-0" />
                  )}
                  <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">{node.label}</span>
                  <span className={cn("max-w-[45%] shrink-0 truncate font-dotmatrix text-xs", valueTone(node.value))}>{formatValue(node.value)}</span>
                </button>
              )
            })
          )}
        </div>
      </div>

      <p aria-live="polite" className="px-4 pb-3.5 font-dotmatrix text-xs text-muted-foreground">
        {selected ? `SELECTED / ${selected}` : "NO NODE SELECTED"}
      </p>
    </div>
  )
}

export { StateInspector }
