import * as React from "react"

import { StatusIndicator, type Status } from "../status-indicator/status-indicator"
import { ChevronDownIcon, ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface AgentNode {
  id: string
  name: string
  role: string
  status?: Status
  cost?: string
  children?: AgentNode[]
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function parseCost(cost?: string) {
  if (!cost) return 0
  const value = Number.parseFloat(cost.replace(/[^0-9.-]/g, ""))
  return Number.isFinite(value) ? value : 0
}

function totalCost(nodes: AgentNode[]): number {
  return nodes.reduce(
    (sum, node) => sum + parseCost(node.cost) + totalCost(node.children ?? []),
    0,
  )
}

function collectCollapsedBeyond(nodes: AgentNode[], depth: number, into: Set<string>) {
  for (const node of nodes) {
    if (depth >= 2 && node.children?.length) into.add(node.id)
    if (node.children) collectCollapsedBeyond(node.children, depth + 1, into)
  }
}

function AgentTreeRow({
  node,
  depth,
  collapsed,
  onToggle,
}: {
  node: AgentNode
  depth: number
  collapsed: ReadonlySet<string>
  onToggle: (id: string) => void
}) {
  const hasChildren = Boolean(node.children?.length)
  const open = hasChildren && !collapsed.has(node.id)

  return (
    <div>
      <div
        data-slot="agent-tree-row"
        data-depth={depth}
        className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors duration-[var(--duration-layout)] ease-[var(--ease-smooth)] hover:bg-muted/60"
      >
        {hasChildren ? (
          <button
            type="button"
            aria-expanded={open}
            aria-label={`${open ? "Collapse" : "Expand"} ${node.name}`}
            onClick={() => onToggle(node.id)}
            className="flex size-5 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            {open ? (
              <ChevronDownIcon className="size-3.5" />
            ) : (
              <ChevronRightIcon className="size-3.5" />
            )}
          </button>
        ) : (
          <span aria-hidden className="size-5 shrink-0" />
        )}
        <span
          aria-hidden
          className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted font-dotmatrix text-xs text-foreground"
        >
          {initials(node.name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-normal text-foreground">{node.name}</p>
          <p className="truncate text-xs font-normal text-muted-foreground">{node.role}</p>
        </div>
        {node.status ? (
          <StatusIndicator status={node.status} showLabel={false} className="shrink-0" />
        ) : null}
        {node.cost ? (
          <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">{node.cost}</span>
        ) : null}
      </div>
      {hasChildren && open ? (
        <div className="ml-5 border-l border-border/40 pl-3">
          {node.children!.map((child) => (
            <AgentTreeRow
              key={child.id}
              node={child}
              depth={depth + 1}
              collapsed={collapsed}
              onToggle={onToggle}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}

function AgentTree({
  nodes,
  title = "Agent tree",
  className,
}: {
  nodes: AgentNode[]
  title?: string
  className?: string
}) {
  const [collapsed, setCollapsed] = React.useState<ReadonlySet<string>>(() => {
    const initial = new Set<string>()
    collectCollapsedBeyond(nodes, 0, initial)
    return initial
  })

  function toggle(id: string) {
    setCollapsed((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const total = totalCost(nodes)

  return (
    <div
      data-slot="agent-tree"
      className={cn(
        "flex w-full max-w-md flex-col rounded-2xl bg-card p-3 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3 px-2 pt-1 pb-2">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          TOTAL{" "}
          <span className="text-foreground">
            $
            {total.toFixed(2)}
          </span>
        </p>
      </div>
      <div className="flex flex-col">
        {nodes.map((node) => (
          <AgentTreeRow
            key={node.id}
            node={node}
            depth={0}
            collapsed={collapsed}
            onToggle={toggle}
          />
        ))}
      </div>
    </div>
  )
}

export { AgentTree }
export type { AgentNode }
