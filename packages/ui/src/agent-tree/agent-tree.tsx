import * as React from "react"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Card, CardContent, CardHeader, CardTitle } from "../card/card"
import { StatusIndicator, type Status } from "../status-indicator/status-indicator"
import { ChevronRightIcon } from "@kumi/icons"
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
  const panelId = `agent-tree-children-${node.id}`

  return (
    <div>
      <div
        data-slot="agent-tree-row"
        data-depth={depth}
        className="flex items-center gap-2.5 rounded-lg px-1.5 py-1.5 transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted/60"
      >
        {hasChildren ? (
          <Button
            variant="ghost"
            size="icon-xs"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={`${open ? "Collapse" : "Expand"} ${node.name}`}
            onClick={() => onToggle(node.id)}
            className="shrink-0"
          >
            <span
              aria-hidden
              className={cn(
                "inline-flex transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
                open && "rotate-90",
              )}
            >
              <ChevronRightIcon className="size-3.5" />
            </span>
          </Button>
        ) : (
          <span aria-hidden className="size-6 shrink-0" />
        )}

        <Avatar className="shrink-0">
          <AvatarFallback className="font-dotmatrix text-xs">{initials(node.name)}</AvatarFallback>
        </Avatar>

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
        <div
          id={panelId}
          className="s02-pop-in ml-6 border-l border-border/40 pl-3"
        >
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
    <Card data-slot="agent-tree" size="sm" className={cn("w-full max-w-md", className)}>
      <CardHeader>
        <div className="flex items-baseline justify-between gap-3">
          <CardTitle className="truncate">{title}</CardTitle>
          <Badge variant="outline" className="font-dotmatrix text-[0.65rem] tabular-nums">
            TOTAL ${total.toFixed(2)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col">
        {nodes.map((node) => (
          <AgentTreeRow
            key={node.id}
            node={node}
            depth={0}
            collapsed={collapsed}
            onToggle={toggle}
          />
        ))}
      </CardContent>
    </Card>
  )
}

export { AgentTree }
export type { AgentNode }
