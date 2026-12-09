import * as React from "react"
import { cn } from "@kumi/utils"

type AgentGraphNodeKind = "agent" | "tool"
type AgentGraphNodeStatus = "idle" | "running" | "attention" | "done"

interface AgentGraphNode {
  id: string
  label: string
  kind: AgentGraphNodeKind
  status?: AgentGraphNodeStatus
  calls?: number
}

interface AgentGraphEdge {
  from: string
  to: string
  active?: boolean
  label?: string
}

function AgentGraph({
  nodes,
  edges,
  title = "Agent network",
  className,
}: {
  nodes: AgentGraphNode[]
  edges: AgentGraphEdge[]
  title?: string
  className?: string
}) {
  const [selectedId, setSelectedId] = React.useState<string | null>(
    () => nodes.find((n) => n.status === "attention" || n.status === "running")?.id ?? nodes[0]?.id ?? null,
  )

  const agents = nodes.filter((n) => n.kind === "agent")
  const tools = nodes.filter((n) => n.kind === "tool")

  const positions = React.useMemo(() => {
    const map = new Map<string, { x: number; y: number }>()
    const cx = 220
    const cy = 120
    agents.forEach((node, idx) => {
      const y = agents.length === 1 ? cy : 55 + (idx / Math.max(1, agents.length - 1)) * 130
      map.set(node.id, { x: 108, y })
    })
    tools.forEach((node, idx) => {
      const angle = ((idx / Math.max(1, tools.length)) * Math.PI * 1.4) - Math.PI * 0.7
      map.set(node.id, {
        x: cx + 125 + Math.cos(angle) * 28,
        y: cy + Math.sin(angle) * 86,
      })
    })
    return map
  }, [agents, tools])

  const selected = nodes.find((n) => n.id === selectedId)
  const linkedCount = edges.filter((e) => e.from === selectedId || e.to === selectedId).length

  return (
    <section
      data-slot="agent-graph"
      aria-label={title}
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {agents.length} AGENTS · {tools.length} TOOLS
        </p>
      </div>

      <div className="overflow-x-auto">
        <svg viewBox="0 0 440 240" className="min-w-[360px] w-full" role="img" aria-label={title}>
          {edges.map((edge, idx) => {
            const p1 = positions.get(edge.from)
            const p2 = positions.get(edge.to)
            if (!p1 || !p2) return null
            const highlighted = selectedId === edge.from || selectedId === edge.to
            const midX = (p1.x + p2.x) / 2
            const midY = (p1.y + p2.y) / 2 - 14
            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <path
                  d={`M ${p1.x} ${p1.y} Q ${midX} ${midY}, ${p2.x} ${p2.y}`}
                  fill="none"
                  stroke="var(--foreground)"
                  strokeOpacity={edge.active || highlighted ? 0.85 : 0.22}
                  strokeWidth={edge.active ? 1.8 : 1.2}
                  strokeDasharray={edge.active ? "4 3" : undefined}
                />
                {edge.active ? (
                  <circle
                    cx={midX}
                    cy={(p1.y + p2.y) / 2 - 7}
                    r={3}
                    fill="var(--foreground)"
                    className="s02-breathe"
                  />
                ) : null}
              </g>
            )
          })}

          {nodes.map((node) => {
            const pos = positions.get(node.id)
            if (!pos) return null
            const isSelected = node.id === selectedId
            const attention = node.status === "attention"
            const running = node.status === "running"
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.label} (${node.kind})`}
                aria-pressed={isSelected}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    setSelectedId(node.id)
                  }
                }}
                className="cursor-pointer outline-none"
              >
                {attention || running ? (
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={22}
                    fill="none"
                    stroke="var(--foreground)"
                    strokeOpacity={0.3}
                    strokeDasharray={attention ? "3 3" : undefined}
                    className="s02-breathe"
                  />
                ) : null}
                <rect
                  x={pos.x - (node.kind === "agent" ? 44 : 38)}
                  y={pos.y - 16}
                  width={node.kind === "agent" ? 88 : 76}
                  height={32}
                  rx={node.kind === "agent" ? 8 : 6}
                  fill={isSelected ? "var(--foreground)" : "var(--muted)"}
                  stroke="var(--foreground)"
                  strokeOpacity={isSelected ? 1 : 0.22}
                  strokeWidth={1}
                />
                <text
                  x={pos.x}
                  y={pos.y + 4}
                  textAnchor="middle"
                  fill={isSelected ? "var(--background)" : "var(--foreground)"}
                  className="font-dotmatrix text-[10px]"
                >
                  {node.label}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {selected ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/45 px-3 py-2 text-xs">
          <span className="text-foreground">
            <span className="font-dotmatrix uppercase text-muted-foreground">
              {selected.kind} ·{" "}
            </span>
            {selected.label}
          </span>
          <span className="font-dotmatrix text-muted-foreground tabular-nums">
            {linkedCount} LINKS{selected.calls ? ` · ${selected.calls} CALLS` : ""} ·{" "}
            {(selected.status ?? "idle").toUpperCase()}
          </span>
        </div>
      ) : null}
    </section>
  )
}

export { AgentGraph }
export type { AgentGraphEdge, AgentGraphNode, AgentGraphNodeKind, AgentGraphNodeStatus }
