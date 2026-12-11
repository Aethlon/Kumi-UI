import * as React from "react"
import { ArrowUpRightIcon as ArrowUpRight, ListTreeIcon as TreeStructure } from "@kumi/icons"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
} from "../agent-ui"
import { cn } from "@kumi/utils"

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
  const parts = name.trim().split(/\s+/)
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  return name.slice(0, 2).toUpperCase()
}

function AgentOrgChart({
  nodes,
  escalation,
  title = "Operations",
  subtitle,
  className,
}: {
  nodes: AgentOrgNode[]
  escalation?: AgentOrgEscalation
  title?: string
  subtitle?: string
  className?: string
}) {
  const [selectedId, setSelectedId] = React.useState<string>(nodes[0]?.id ?? "")

  const nodeById = new Map(nodes.map((n) => [n.id, n]))
  const childrenMap = new Map<string, AgentOrgNode[]>()
  const roots: AgentOrgNode[] = []

  nodes.forEach((n) => {
    if (!n.reportsTo || !nodeById.has(n.reportsTo)) {
      roots.push(n)
    } else {
      const list = childrenMap.get(n.reportsTo) ?? []
      list.push(n)
      childrenMap.set(n.reportsTo, list)
    }
  })

  const personCount = nodes.filter((n) => n.kind === "person").length
  const agentCount = nodes.filter((n) => n.kind === "agent").length

  // Trace escalation ancestor chain so the glowing amber wire connects all affected nodes
  const escalationChain = React.useMemo(() => {
    const set = new Set<string>()
    if (!escalation) return set
    const byId = new Map(nodes.map((n) => [n.id, n]))
    let curr: string | undefined = escalation.from
    let guard = 0
    while (curr && guard < 20) {
      set.add(curr)
      if (curr === escalation.to) break
      curr = byId.get(curr)?.reportsTo
      guard += 1
    }
    set.add(escalation.to)
    return set
  }, [escalation, nodes])

  const selected = nodeById.get(selectedId) ?? roots[0]

  function resolveName(id: string) {
    return nodeById.get(id)?.name ?? id
  }

  function renderNode(node: AgentOrgNode, visited: Set<string>, depth = 0): React.ReactNode {
    if (visited.has(node.id)) return null
    const nextVisited = new Set(visited)
    nextVisited.add(node.id)
    const kids = childrenMap.get(node.id) ?? []
    const isSelected = selected?.id === node.id
    const isEscalating = escalationChain.has(node.id)
    const isSource = escalation?.from === node.id

    return (
      <div key={node.id} className="flex flex-col items-center">
        <button
          type="button"
          aria-pressed={isSelected}
          data-node-id={node.id}
          data-selected={isSelected || undefined}
          onClick={() => setSelectedId(node.id)}
          style={{ animationDelay: `${Math.min(depth * 45, 280)}ms` }}
          className={cn(
            "group relative flex w-44 flex-col gap-2 rounded-xl border p-3 text-left transition-all duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 s02-pop-in motion-reduce:animate-none",
            isEscalating
              ? "border-rx-amber/50 bg-rx-amber/[0.05]"
              : isSelected
                ? "border-rx-sky/50 bg-rx-sky/[0.04]"
                : "border-border/35 bg-muted/25 hover:border-border/65 hover:bg-muted/45",
          )}
        >
          <div className="flex items-center gap-2.5">
            {node.kind === "agent" ? (
              <AgentMark
                name={node.name}
                active={isEscalating}
                tone={isSource ? "amber" : "auto"}
                size="md"
              />
            ) : (
              <span
                aria-hidden
                className={cn(
                  "relative flex size-7 shrink-0 items-center justify-center rounded-full border font-dotmatrix text-[0.65rem]",
                  isEscalating
                    ? "border-rx-amber/50 bg-rx-amber/15 text-rx-amber"
                    : "border-rx-sky/35 bg-rx-sky/12 text-foreground",
                )}
              >
                {initials(node.name)}
                {isEscalating ? (
                  <span className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-rx-amber ring-2 ring-background" />
                ) : null}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs text-foreground">{node.name}</p>
              <p className="truncate font-dotmatrix text-[0.58rem] text-muted-foreground uppercase">
                {node.kind === "person"
                  ? kids.length > 0
                    ? `Owns ${kids.length}`
                    : "Lead"
                  : isSource
                    ? "Waiting"
                    : "Working"}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-border/20 pt-2">
            <span className="font-dotmatrix text-[0.58rem] text-muted-foreground uppercase">
              {node.kind}
            </span>
            {isSource ? (
              <span className="rounded bg-rx-amber/15 px-1.5 py-0.5 font-dotmatrix text-[0.58rem] text-rx-amber">
                Waiting
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 font-dotmatrix text-[0.58rem] text-muted-foreground">
                <span aria-hidden className="size-1 rounded-full bg-rx-emerald" />
                Active
              </span>
            )}
          </div>
        </button>

        {kids.length > 0 ? (
          <>
            <span
              aria-hidden
              className={cn(
                "h-5 w-[1.5px] transition-colors duration-300 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                kids.some((k) => escalationChain.has(k.id))
                  ? "bg-rx-amber/70"
                  : "bg-border/55",
              )}
            />
            <div className="relative flex items-start">
              {kids.map((child, idx) => {
                const branchHot = escalationChain.has(child.id)
                const stemColor = branchHot
                  ? "bg-rx-amber/70 transition-colors duration-300"
                  : "bg-border/55 transition-colors duration-300"
                return (
                  <div key={child.id} className="relative flex flex-col items-center px-2 pt-5">
                    <span
                      aria-hidden
                      className={cn(
                        "absolute top-0 left-1/2 h-5 w-[1.5px] -translate-x-1/2",
                        stemColor,
                      )}
                    />
                    {kids.length > 1 ? (
                      <span
                        aria-hidden
                        className={cn(
                          "absolute top-0 h-[1.5px]",
                          branchHot ? "bg-rx-amber/70" : "bg-border/55",
                          idx === 0 && "left-1/2 right-0",
                          idx === kids.length - 1 && "left-0 right-1/2",
                          idx > 0 && idx < kids.length - 1 && "left-0 right-0",
                        )}
                      />
                    ) : null}
                    {renderNode(child, nextVisited, depth + 1)}
                  </div>
                )
              })}
            </div>
          </>
        ) : null}
      </div>
    )
  }

  return (
    <AgentSurface
      data-slot="agent-org-chart"
      aria-label={title}
      className={cn("max-w-4xl", className)}
    >
      <AgentSurfaceHeader
        icon={<TreeStructure size={16} weight="light" className="text-rx-sky" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <div className="flex flex-wrap items-center gap-2.5">
            {escalation ? (
              <AgentStatusPill status="waiting" label="1 waiting" />
            ) : (
              <AgentStatusPill status="done" label="Aligned" />
            )}
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              {personCount} people · {agentCount} agents
            </span>
          </div>
        }
      />

      <div className="overflow-x-auto overscroll-x-contain pb-1">
        <div className="flex w-max min-w-full items-start justify-center gap-3 px-2 py-2">
          {roots.map((root) => (
            <div key={root.id}>{renderNode(root, new Set())}</div>
          ))}
        </div>
        {nodes.length === 0 ? (
          <p className="s02-pop-in py-5 text-center text-xs text-muted-foreground motion-reduce:animate-none">
            No nodes configured
          </p>
        ) : null}
      </div>

      {escalation ? (
        <div
          data-slot="agent-org-escalation"
          className="s02-pop-in flex flex-wrap items-center gap-2 rounded-xl border border-rx-amber/35 bg-rx-amber/[0.06] px-3.5 py-2.5 motion-reduce:animate-none"
        >
          <ArrowUpRight size={15} weight="light" className="shrink-0 text-rx-amber" aria-hidden />
          <p className="min-w-0 flex-1 text-xs text-foreground">
            <span className="font-dotmatrix text-[0.62rem] tracking-widest text-rx-amber uppercase">
              Escalation ·{" "}
            </span>
            {resolveName(escalation.from)} → {resolveName(escalation.to)}
            <span className="text-muted-foreground"> — {escalation.reason}</span>
          </p>
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { AgentOrgChart }
export type { AgentOrgEscalation, AgentOrgKind, AgentOrgNode }
