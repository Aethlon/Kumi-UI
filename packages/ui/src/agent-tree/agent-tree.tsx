import * as React from "react"
import { CaretDown, CaretRight, TreeStructure } from "@phosphor-icons/react"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  type AgentPillStatus,
} from "../agent-ui"
import { cn } from "@kumi/utils"

interface AgentNode {
  id: string
  name: string
  role?: string
  status?: "idle" | "running" | "busy" | "complete" | "paused" | "error"
  cost?: string
  children?: AgentNode[]
}

function parseCost(cost?: string) {
  if (!cost) return 0
  const n = Number.parseFloat(cost.replace(/[^0-9.-]/g, ""))
  return Number.isFinite(n) ? n : 0
}

function summarizeTree(nodes: AgentNode[]): {
  count: number
  running: number
  failed: number
  cost: number
} {
  let count = 0
  let running = 0
  let failed = 0
  let cost = 0
  for (const n of nodes) {
    count += 1
    if (n.status === "running" || n.status === "busy") running += 1
    if (n.status === "error") failed += 1
    cost += parseCost(n.cost)
    if (n.children) {
      const sub = summarizeTree(n.children)
      count += sub.count
      running += sub.running
      failed += sub.failed
      cost += sub.cost
    }
  }
  return { count, running, failed, cost }
}

function collectCollapsedBeyond(nodes: AgentNode[], depth: number, out: Set<string>) {
  for (const n of nodes) {
    if (depth >= 2 && n.children?.length) out.add(n.id)
    if (n.children) collectCollapsedBeyond(n.children, depth + 1, out)
  }
}

function toPillStatus(status: AgentNode["status"]): AgentPillStatus {
  if (status === "running" || status === "busy") return "running"
  if (status === "complete") return "done"
  if (status === "error") return "failed"
  if (status === "paused") return "waiting"
  return "idle"
}

function TreeBranchNode({
  node,
  collapsed,
  onToggle,
  visited = new Set<string>(),
}: {
  node: AgentNode
  collapsed: ReadonlySet<string>
  onToggle: (id: string) => void
  visited?: Set<string>
}) {
  if (visited.has(node.id)) return null
  const nextVisited = new Set(visited)
  nextVisited.add(node.id)

  const children = node.children ?? []
  const hasChildren = children.length > 0
  const isCollapsed = collapsed.has(node.id)
  const isRunning = node.status === "running" || node.status === "busy"
  const isFailed = node.status === "error"
  const pillStatus = toPillStatus(node.status)

  const railColor = isFailed
    ? "bg-rx-rose/65"
    : isRunning
      ? "bg-rx-sky/65"
      : "bg-border/50"

  return (
    <div className="flex flex-col items-center">
      <div
        className={cn(
          "relative flex w-52 flex-col gap-2 rounded-xl border p-3 transition-colors",
          isFailed
            ? "border-rx-rose/40 bg-rx-rose/[0.04]"
            : isRunning
              ? "border-rx-sky/40 bg-rx-sky/[0.03]"
              : "border-border/35 bg-muted/25",
        )}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <AgentMark name={node.name} active={isRunning} size="sm" />
            <div className="min-w-0">
              <p className="truncate text-xs text-foreground">{node.name}</p>
              {node.role ? (
                <p className="truncate font-dotmatrix text-[0.6rem] text-muted-foreground">
                  {node.role}
                </p>
              ) : null}
            </div>
          </div>
          <AgentStatusPill status={pillStatus} />
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-border/20 pt-2 font-dotmatrix text-[0.62rem] text-muted-foreground tabular-nums">
          <span>{node.cost ?? "$0.00"}</span>
          {hasChildren ? (
            <button
              type="button"
              aria-expanded={!isCollapsed}
              aria-label={isCollapsed ? `Expand ${node.name}` : `Collapse ${node.name}`}
              onClick={() => onToggle(node.id)}
              className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-muted-foreground hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <span>{children.length}</span>
              {isCollapsed ? (
                <CaretRight size={10} weight="light" />
              ) : (
                <CaretDown size={10} weight="light" />
              )}
            </button>
          ) : (
            <span>leaf</span>
          )}
        </div>
      </div>

      {hasChildren && !isCollapsed ? (
        <>
          <span aria-hidden className={cn("h-5 w-[1.5px]", railColor)} />
          <div className="relative flex items-start">
            {children.map((child, idx) => {
              const childLine =
                child.status === "error"
                  ? "bg-rx-rose/65"
                  : child.status === "running" || child.status === "busy"
                    ? "bg-rx-sky/65"
                    : "bg-border/50"
              return (
                <div
                  key={child.id}
                  className="relative flex flex-col items-center px-2 pt-5"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-0 left-1/2 h-5 w-[1.5px] -translate-x-1/2",
                      childLine,
                    )}
                  />
                  {children.length > 1 ? (
                    <span
                      aria-hidden
                      className={cn(
                        "absolute top-0 h-[1.5px]",
                        railColor,
                        idx === 0 && "left-1/2 right-0",
                        idx === children.length - 1 && "left-0 right-1/2",
                        idx > 0 && idx < children.length - 1 && "left-0 right-0",
                      )}
                    />
                  ) : null}
                  <TreeBranchNode
                    node={child}
                    collapsed={collapsed}
                    onToggle={onToggle}
                    visited={nextVisited}
                  />
                </div>
              )
            })}
          </div>
        </>
      ) : null}
    </div>
  )
}

function AgentTree({
  nodes,
  title = "Agents",
  subtitle,
  className,
}: {
  nodes: AgentNode[]
  title?: string
  subtitle?: string
  className?: string
}) {
  const [collapsed, setCollapsed] = React.useState<ReadonlySet<string>>(() => {
    const init = new Set<string>()
    collectCollapsedBeyond(nodes, 0, init)
    return init
  })

  function toggle(id: string) {
    setCollapsed((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const stats = summarizeTree(nodes)

  return (
    <AgentSurface
      data-slot="agent-tree"
      aria-label={title}
      className={cn("max-w-4xl", className)}
    >
      <AgentSurfaceHeader
        icon={<TreeStructure size={16} weight="light" className="text-rx-sky" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <div className="flex flex-wrap items-center gap-3 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
            <span>{stats.count} agents</span>
            {stats.running > 0 ? (
              <span className="text-rx-sky">{stats.running} running</span>
            ) : null}
            {stats.failed > 0 ? (
              <span className="rounded bg-rx-rose/15 px-1.5 py-0.5 text-rx-rose">
                {stats.failed} failed
              </span>
            ) : null}
            <span className="text-foreground">${stats.cost.toFixed(2)}</span>
          </div>
        }
      />

      <div className="overflow-x-auto pb-2">
        <div className="flex w-max min-w-full items-start justify-center gap-4 px-2 py-2">
          {nodes.map((node) => (
            <TreeBranchNode
              key={node.id}
              node={node}
              collapsed={collapsed}
              onToggle={toggle}
            />
          ))}
        </div>
      </div>
    </AgentSurface>
  )
}

export { AgentTree }
export type { AgentNode }
