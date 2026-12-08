import { ArrowUpRight } from "@phosphor-icons/react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

type AgentOrgKind = "person" | "agent"

interface AgentOrgNode {
  id: string
  name: string
  kind: AgentOrgKind
  reportsTo?: string
}

interface AgentOrgEscalation {
  from: string
  to: string
  reason: string
}

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function computeLevels(nodes: AgentOrgNode[]): Map<string, number> {
  const byId = new Map(nodes.map((node) => [node.id, node]))
  const levels = new Map<string, number>()

  function levelOf(node: AgentOrgNode, seen: Set<string>): number {
    if (levels.has(node.id)) return levels.get(node.id)!
    if (!node.reportsTo || seen.has(node.id)) return 0
    const parent = byId.get(node.reportsTo)
    if (!parent) return 0
    seen.add(node.id)
    const level = 1 + levelOf(parent, seen)
    levels.set(node.id, level)
    return level
  }

  for (const node of nodes) levelOf(node, new Set<string>())
  return levels
}

function AgentOrgChart({
  nodes,
  title = "Org chart",
  escalation,
  className,
}: {
  nodes: AgentOrgNode[]
  title?: string
  escalation?: AgentOrgEscalation
  className?: string
}) {
  const byId = new Map(nodes.map((node) => [node.id, node]))
  const childrenByParent = new Map<string, AgentOrgNode[]>()
  for (const node of nodes) {
    if (node.reportsTo && byId.has(node.reportsTo)) {
      const siblings = childrenByParent.get(node.reportsTo) ?? []
      siblings.push(node)
      childrenByParent.set(node.reportsTo, siblings)
    }
  }

  const levels = computeLevels(nodes)
  const maxLevel = nodes.length ? Math.max(...levels.values(), 0) : 0
  const personCount = nodes.filter((node) => node.kind === "person").length
  const agentCount = nodes.length - personCount

  let roots = nodes.filter(
    (node) => !node.reportsTo || !byId.has(node.reportsTo),
  )
  if (roots.length === 0 && nodes.length > 0) roots = [nodes[0]]

  function resolveName(ref: string) {
    return byId.get(ref)?.name ?? nodes.find((node) => node.name === ref)?.name ?? ref
  }

  function isEscalated(node: AgentOrgNode) {
    if (!escalation) return false
    const matches = (ref: string) => ref === node.id || ref === node.name
    return matches(escalation.from) || matches(escalation.to)
  }

  function renderNode(node: AgentOrgNode, visited: ReadonlySet<string>) {
    const children = (childrenByParent.get(node.id) ?? []).filter(
      (child) => !visited.has(child.id),
    )
    const nextVisited = new Set(visited)
    nextVisited.add(node.id)
    const reports = childrenByParent.get(node.id)?.length ?? 0
    const escalated = isEscalated(node)

    return (
      <div key={node.id} className="flex flex-col items-center">
        <div
          data-slot="agent-org-node"
          data-kind={node.kind}
          data-escalation={escalated || undefined}
          title={`${node.name} — ${reports} direct report${reports === 1 ? "" : "s"}`}
          className={cn(
            "group flex w-36 flex-col items-center gap-1.5 rounded-2xl bg-muted/40 px-3 py-3 text-center transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/70",
            escalated && "ring-2 ring-rx-amber/70",
          )}
        >
          {node.kind === "person" ? (
            <Avatar>
              <AvatarFallback className="font-dotmatrix text-xs">
                {initials(node.name)}
              </AvatarFallback>
            </Avatar>
          ) : (
            <span
              aria-hidden
              className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand/10 font-dotmatrix text-xs text-brand"
            >
              {initials(node.name)}
            </span>
          )}
          <span className="w-full truncate text-sm font-normal text-foreground">{node.name}</span>
          <span
            className={cn(
              "font-dotmatrix text-[0.65rem] tracking-widest uppercase",
              node.kind === "agent" ? "text-brand" : "text-muted-foreground",
            )}
          >
            {node.kind}
          </span>
          <span className="h-4 font-dotmatrix text-[0.65rem] text-muted-foreground opacity-0 transition-opacity duration-200 ease-[var(--ease-snappy)] group-hover:opacity-100">
            {reports} REPORT{reports === 1 ? "" : "S"}
          </span>
        </div>

        {children.length > 0 ? (
          <>
            <span aria-hidden className="h-5 w-px bg-border/60" />
            <div className="relative flex items-start">
              {children.map((child, index) => (
                <div key={child.id} className="relative flex flex-col items-center px-2 pt-5">
                  <span
                    aria-hidden
                    className="absolute top-0 left-1/2 h-5 w-px -translate-x-1/2 bg-border/60"
                  />
                  {children.length > 1 ? (
                    <span
                      aria-hidden
                      className={cn(
                        "absolute top-0 h-px bg-border/60",
                        index === 0 && "left-1/2 right-0",
                        index === children.length - 1 && "left-0 right-1/2",
                        index > 0 &&
                          index < children.length - 1 &&
                          "left-0 right-0",
                      )}
                    />
                  ) : null}
                  {renderNode(child, nextVisited)}
                </div>
              ))}
            </div>
          </>
        ) : null}
      </div>
    )
  }

  return (
    <div
      data-slot="agent-org-chart"
      className={cn(
        "flex w-full max-w-3xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {maxLevel + 1} LEVELS · {personCount} PEOPLE · {agentCount} AGENTS
        </p>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="flex w-max min-w-full items-start justify-center gap-2 px-2">
          {roots.map((root) => (
            <div key={root.id} className="px-1">
              {renderNode(root, new Set<string>())}
            </div>
          ))}
        </div>
        {nodes.length === 0 ? (
          <p className="py-6 text-center text-xs font-normal text-muted-foreground">
            No one here yet
          </p>
        ) : null}
      </div>

      {escalation ? (
        <div
          data-slot="agent-org-escalation"
          className="flex items-center gap-2.5 rounded-xl bg-rx-amber/10 px-3 py-2.5"
        >
          <ArrowUpRight weight="light" className="size-4 shrink-0 text-rx-amber" aria-hidden />
          <p className="min-w-0 text-sm font-normal text-foreground">
            <span className="font-dotmatrix text-[0.65rem] tracking-widest text-rx-amber uppercase">
              Escalation
            </span>{" "}
            {resolveName(escalation.from)} → {resolveName(escalation.to)}
            <span className="text-muted-foreground"> — {escalation.reason}</span>
          </p>
        </div>
      ) : null}
    </div>
  )
}

export { AgentOrgChart }
export type { AgentOrgEscalation, AgentOrgKind, AgentOrgNode }
