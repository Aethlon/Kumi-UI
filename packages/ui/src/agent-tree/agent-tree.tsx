import * as React from "react"
import { ChevronDownIcon as CaretDown, ListTreeIcon as TreeStructure } from "@kumi/icons"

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

/* One stroke tone per branch: the whole connector mirrors its parent's state,
   so the trunk, rail and stubs always read as a single continuous line. */
function branchTone(status: AgentNode["status"]) {
  if (status === "error") {
    return { line: "bg-rx-rose/65", edge: "border-rx-rose/65" }
  }
  if (status === "running" || status === "busy") {
    return { line: "bg-rx-sky/65", edge: "border-rx-sky/65" }
  }
  return { line: "bg-border/50", edge: "border-border/50" }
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

  const tone = branchTone(node.status)

  return (
    <div className="flex flex-col items-center">
      <div
        data-state={pillStatus}
        className={cn(
          "relative flex w-52 flex-col gap-2 rounded-xl border p-3 transition-[border-color,background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] hover:border-border/60",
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
          <AgentStatusPill key={pillStatus} status={pillStatus} className="s02-pop-in" />
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-border/20 pt-2 font-dotmatrix text-[0.62rem] text-muted-foreground tabular-nums">
          <span key={node.cost ?? "$0.00"} className="s02-pop-in">{node.cost ?? "$0.00"}</span>
          {hasChildren ? (
            <button
              type="button"
              aria-expanded={!isCollapsed}
              aria-label={isCollapsed ? `Expand ${node.name}` : `Collapse ${node.name}`}
              onClick={() => onToggle(node.id)}
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-md px-1.5 py-0.5 text-muted-foreground outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground active:scale-95 focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-6 sm:min-w-6"
            >
              <span>{children.length}</span>
              <CaretDown
                size={10}
                weight="light"
                aria-hidden
                className={cn(
                  "transition-transform duration-200 ease-[var(--ease-snappy)]",
                  isCollapsed && "-rotate-90",
                )}
              />
            </button>
          ) : (
            <span>leaf</span>
          )}
        </div>
      </div>

      {hasChildren ? (
        <div
          data-slot="agent-tree-children"
          data-state={isCollapsed ? "closed" : "open"}
          inert={isCollapsed}
          className={cn(
            "grid w-max transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
            isCollapsed
              ? "[grid-template-rows:0fr] opacity-0"
              : "[grid-template-rows:1fr] opacity-100",
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="flex flex-col items-center">
              {/* Trunk: parent bottom center down to the rail. It breathes only
                  while the branch is live (motion collapses under reduced
                  motion through the token guard). */}
              <span
                aria-hidden
                className={cn(
                  "h-5 w-px transition-colors duration-200",
                  tone.line,
                  isRunning && "s02-breathe",
                )}
              />
              <div className="s02-list-in relative flex items-start">
                {children.map((child, idx) => {
                  const first = idx === 0
                  const last = idx === children.length - 1
                  const single = children.length === 1
                  return (
                    <div
                      key={child.id}
                      className="relative flex flex-col items-center px-2 pt-5"
                    >
                      {/* Rail: each child draws only its inner half (left half
                          except the first, right half except the last), so
                          segments never double up. The outer ends turn down
                          through a rounded elbow that lands exactly on the
                          child's stub. */}
                      {!single && first ? (
                        <>
                          <span
                            aria-hidden
                            className={cn(
                              "absolute top-0 left-1/2 size-2 rounded-tl-[4px] border-t border-l",
                              tone.edge,
                            )}
                          />
                          <span
                            aria-hidden
                            className={cn(
                              "absolute top-0 right-0 left-[calc(50%+0.5rem)] h-px",
                              tone.line,
                            )}
                          />
                        </>
                      ) : null}
                      {!single && last ? (
                        <>
                          <span
                            aria-hidden
                            className={cn(
                              "absolute top-0 right-1/2 size-2 rounded-tr-[4px] border-t border-r",
                              tone.edge,
                            )}
                          />
                          <span
                            aria-hidden
                            className={cn(
                              "absolute top-0 right-[calc(50%+0.5rem)] left-0 h-px",
                              tone.line,
                            )}
                          />
                        </>
                      ) : null}
                      {!single && !first && !last ? (
                        <span
                          aria-hidden
                          className={cn(
                            "absolute top-0 right-0 left-0 h-px",
                            tone.line,
                          )}
                        />
                      ) : null}
                      {/* Stub: rail down to the child's top center. Under an
                          elbow it starts where the corner ends. */}
                      <span
                        aria-hidden
                        className={cn(
                          "absolute left-1/2 w-px -translate-x-1/2",
                          tone.line,
                          single || (!first && !last) ? "top-0 h-5" : "top-2 h-3",
                        )}
                      />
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
            </div>
          </div>
        </div>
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
      className={className}
    >
      <AgentSurfaceHeader
        icon={<TreeStructure size={16} weight="light" className="text-rx-sky" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <div className="flex flex-wrap items-center gap-3 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
            <span key={`count-${stats.count}`} className="s02-pop-in">{stats.count} agents</span>
            {stats.running > 0 ? (
              <span key={`running-${stats.running}`} className="s02-pop-in text-rx-sky">{stats.running} running</span>
            ) : null}
            {stats.failed > 0 ? (
              <span key={`failed-${stats.failed}`} className="s02-pop-in rounded bg-rx-rose/15 px-1.5 py-0.5 text-rx-rose">
                {stats.failed} failed
              </span>
            ) : null}
            <span key={`cost-${stats.cost.toFixed(2)}`} className="s02-pop-in text-foreground">${stats.cost.toFixed(2)}</span>
          </div>
        }
      />

      <div className="overflow-x-auto overscroll-contain pb-2">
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
