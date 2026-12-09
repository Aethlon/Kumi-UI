import * as React from "react"
import { ShareNetwork } from "@phosphor-icons/react"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { cn } from "@kumi/utils"

type AgentGraphNodeKind = "agent" | "tool" | "user"
type AgentGraphNodeStatus = "idle" | "running" | "attention" | "done"

interface AgentGraphNode {
  id: string
  label: string
  kind: AgentGraphNodeKind
  status?: AgentGraphNodeStatus
  calls?: number
  cost?: string
  detail?: string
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
  subtitle,
  showTelemetry = true,
  className,
}: {
  nodes: AgentGraphNode[]
  edges: AgentGraphEdge[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const [selectedId, setSelectedId] = React.useState<string | null>(
    () =>
      nodes.find((n) => n.status === "attention" || n.status === "running")?.id ??
      nodes[0]?.id ??
      null,
  )
  const [hoveredId, setHoveredId] = React.useState<string | null>(null)

  const focusId = hoveredId ?? selectedId

  // Concentric 2-orbit placement: hub (first agent) centered, other agents inner ring, tools/user outer ring
  const positions = React.useMemo(() => {
    const map = new Map<string, { x: number; y: number }>()
    const cx = 240
    const cy = 140
    const agents = nodes.filter((n) => n.kind === "agent")
    const outer = nodes.filter((n) => n.kind !== "agent")

    const hub = agents[0]
    if (hub) map.set(hub.id, { x: cx, y: cy })

    const innerRing = agents.slice(1)
    innerRing.forEach((node, idx) => {
      const angle = (idx / Math.max(1, innerRing.length)) * Math.PI * 2 - Math.PI / 2
      map.set(node.id, {
        x: cx + Math.cos(angle) * 95,
        y: cy + Math.sin(angle) * 66,
      })
    })

    outer.forEach((node, idx) => {
      const angle = (idx / Math.max(1, outer.length)) * Math.PI * 2 - Math.PI / 4
      map.set(node.id, {
        x: cx + Math.cos(angle) * 176,
        y: cy + Math.sin(angle) * 102,
      })
    })

    return map
  }, [nodes])

  const selected = nodes.find((n) => n.id === selectedId)
  const connectedSet = React.useMemo(() => {
    const set = new Set<string>()
    if (!focusId) return set
    set.add(focusId)
    edges.forEach((edge) => {
      if (edge.from === focusId) set.add(edge.to)
      if (edge.to === focusId) set.add(edge.from)
    })
    return set
  }, [edges, focusId])

  const totalCalls = nodes.reduce((s, n) => s + (n.calls ?? 0), 0)
  const needsAttention = nodes.filter((n) => n.status === "attention").length

  return (
    <AgentSurface
      data-slot="agent-graph"
      aria-label={title}
      className={cn("max-w-2xl", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className="grid size-7 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <ShareNetwork size={15} weight="light" aria-hidden />
          </span>
        }
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={needsAttention > 0 ? "waiting" : "running"}
            label={needsAttention > 0 ? `${needsAttention} needs you` : "Live mesh"}
          />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Nodes", value: nodes.length },
            { label: "Calls", value: totalCalls },
            { label: "Edges", value: `${edges.filter((e) => e.active).length} active` },
          ]}
        />
      ) : null}

      <div className="overflow-x-auto rounded-xl bg-muted/25 p-2">
        <svg viewBox="0 0 480 280" className="min-w-[400px] w-full" role="img" aria-label={title}>
          {/* Orbit reference hairlines */}
          <ellipse cx={240} cy={140} rx={95} ry={66} fill="none" stroke="var(--foreground)" strokeOpacity={0.07} strokeDasharray="3 4" />
          <ellipse cx={240} cy={140} rx={176} ry={102} fill="none" stroke="var(--foreground)" strokeOpacity={0.05} strokeDasharray="3 4" />

          {edges.map((edge, idx) => {
            const p1 = positions.get(edge.from)
            const p2 = positions.get(edge.to)
            if (!p1 || !p2) return null
            const lit = !focusId || edge.from === focusId || edge.to === focusId
            const midX = (p1.x + p2.x) / 2
            const midY = (p1.y + p2.y) / 2 - 12
            const d = `M ${p1.x} ${p1.y} Q ${midX} ${midY}, ${p2.x} ${p2.y}`
            const pathId = `graph-edge-${idx}`

            return (
              <g
                key={`${edge.from}-${edge.to}-${idx}`}
                style={{ opacity: lit ? 1 : 0.18 }}
                className="transition-opacity duration-200"
              >
                <path
                  id={pathId}
                  d={d}
                  fill="none"
                  stroke="var(--foreground)"
                  strokeOpacity={edge.active ? 0.65 : 0.22}
                  strokeWidth={edge.active ? 1.6 : 1.1}
                  strokeDasharray={edge.active ? "4 3" : undefined}
                />
                {edge.active && lit ? (
                  <circle r={2.8} fill="var(--foreground)">
                    <animateMotion dur="1.8s" repeatCount="indefinite" path={d} />
                  </circle>
                ) : null}
              </g>
            )
          })}

          {nodes.map((node) => {
            const pos = positions.get(node.id)
            if (!pos) return null
            const isSelected = node.id === selectedId
            const dimmed = focusId !== null && !connectedSet.has(node.id)
            const attention = node.status === "attention"
            const running = node.status === "running"
            const w = node.kind === "agent" ? 96 : 82
            const h = 30

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.label} (${node.kind})`}
                aria-pressed={isSelected}
                style={{ opacity: dimmed ? 0.35 : 1 }}
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    setSelectedId(node.id)
                  }
                }}
                className="cursor-pointer transition-opacity duration-200 outline-none"
              >
                {attention || running ? (
                  <rect
                    x={pos.x - w / 2 - 4}
                    y={pos.y - h / 2 - 4}
                    width={w + 8}
                    height={h + 8}
                    rx={10}
                    fill="none"
                    stroke="var(--foreground)"
                    strokeOpacity={attention ? 0.55 : 0.3}
                    strokeDasharray={attention ? "3 3" : undefined}
                    className="s02-breathe"
                  />
                ) : null}
                <rect
                  x={pos.x - w / 2}
                  y={pos.y - h / 2}
                  width={w}
                  height={h}
                  rx={node.kind === "agent" ? 8 : 6}
                  fill={isSelected ? "var(--foreground)" : "var(--card)"}
                  stroke="var(--foreground)"
                  strokeOpacity={isSelected ? 1 : 0.18}
                  strokeWidth={1}
                />
                <circle
                  cx={pos.x - w / 2 + 12}
                  cy={pos.y}
                  r={2.5}
                  fill={isSelected ? "var(--background)" : "var(--foreground)"}
                  fillOpacity={running || attention ? 1 : 0.45}
                />
                <text
                  x={pos.x + 4}
                  y={pos.y + 3.5}
                  textAnchor="middle"
                  fill={isSelected ? "var(--background)" : "var(--foreground)"}
                  className="font-dotmatrix text-[9.5px]"
                >
                  {node.label}
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {selected ? (
        <div className="s02-pop-in flex flex-wrap items-center justify-between gap-2.5 rounded-xl bg-muted/45 px-3 py-2.5 text-xs">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <AgentMark
              name={selected.label}
              solid={selected.kind === "user"}
              active={selected.status === "running"}
              size="sm"
            />
            <div className="min-w-0">
              <p className="truncate text-foreground">
                <span className="font-dotmatrix uppercase text-muted-foreground">
                  {selected.kind} ·{" "}
                </span>
                {selected.label}
              </p>
              {selected.detail ? (
                <p className="truncate text-muted-foreground">{selected.detail}</p>
              ) : null}
            </div>
          </div>
          <div className="flex items-center gap-2 font-dotmatrix text-muted-foreground tabular-nums">
            {selected.calls !== undefined ? <span>{selected.calls} CALLS</span> : null}
            {selected.cost ? <span className="text-foreground">{selected.cost}</span> : null}
            <AgentStatusPill
              status={
                selected.status === "attention"
                  ? "waiting"
                  : selected.status === "running"
                    ? "running"
                    : selected.status === "done"
                      ? "done"
                      : "idle"
              }
            />
          </div>
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { AgentGraph }
export type { AgentGraphEdge, AgentGraphNode, AgentGraphNodeKind, AgentGraphNodeStatus }
