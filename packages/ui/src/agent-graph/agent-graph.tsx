import * as React from "react"
import { ShareNetworkIcon as ShareNetwork } from "@kumi/icons"
import { useReducedMotion } from "motion/react"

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

const NODE_STROKES = [
  "var(--rx-sky)",
  "var(--rx-violet)",
  "var(--rx-emerald)",
  "var(--rx-amber)",
  "var(--rx-rose)",
  "var(--rx-cyan)",
] as const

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
  const reduceMotion = useReducedMotion()

  // Draw the mesh once on mount: edges trace in, nodes fade up, staggered <=300ms.
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])

  // Metro-style multi-column DAG layout using BFS layer depth so lanes read left -> right like Ship v2.4
  const positions = React.useMemo(() => {
    const map = new Map<string, { x: number; y: number; color: string }>()
    const inDeg = new Map<string, number>()
    const adj = new Map<string, string[]>()
    nodes.forEach((n) => {
      inDeg.set(n.id, 0)
      adj.set(n.id, [])
    })
    edges.forEach((e) => {
      if (adj.has(e.from) && inDeg.has(e.to)) {
        adj.get(e.from)!.push(e.to)
        inDeg.set(e.to, (inDeg.get(e.to) ?? 0) + 1)
      }
    })

    const depthMap = new Map<string, number>()
    const queue = nodes.filter((n) => (inDeg.get(n.id) ?? 0) === 0).map((n) => n.id)
    queue.forEach((id) => depthMap.set(id, 0))
    const seen = new Set(queue)

    while (queue.length > 0) {
      const id = queue.shift()!
      const d = depthMap.get(id) ?? 0
      for (const nextId of adj.get(id) ?? []) {
        depthMap.set(nextId, Math.max(depthMap.get(nextId) ?? 0, d + 1))
        if (!seen.has(nextId)) {
          seen.add(nextId)
          queue.push(nextId)
        }
      }
    }
    nodes.forEach((n) => {
      if (!depthMap.has(n.id)) depthMap.set(n.id, 0)
    })

    const layers = new Map<number, AgentGraphNode[]>()
    nodes.forEach((n) => {
      const d = depthMap.get(n.id) ?? 0
      const list = layers.get(d) ?? []
      list.push(n)
      layers.set(d, list)
    })

    const layerKeys = Array.from(layers.keys()).sort((a, b) => a - b)
    const maxLayer = Math.max(1, layerKeys.length - 1)

    layerKeys.forEach((d, li) => {
      const items = layers.get(d)!
      const x = 58 + (li / maxLayer) * 384
      items.forEach((node, idx) => {
        const y = ((idx + 1) / (items.length + 1)) * 212 + 24
        map.set(node.id, {
          x,
          y,
          color:
            node.status === "attention"
              ? "var(--rx-amber)"
              : NODE_STROKES[(idx + li) % NODE_STROKES.length],
        })
      })
    })
    return map
  }, [nodes, edges])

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
      className={cn("max-w-3xl", className)}
    >
      <AgentSurfaceHeader
        icon={<ShareNetwork size={15} weight="light" className="text-rx-sky" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={needsAttention > 0 ? "waiting" : "running"}
            label={needsAttention > 0 ? `${needsAttention} Waiting` : "Live mesh"}
          />
        }
      />

      {/* Colored filterable metro legend bar */}
      <div className="flex flex-wrap items-center gap-1.5">
        {nodes.map((n, idx) => {
          const isSelected = n.id === selectedId
          const stroke = NODE_STROKES[idx % NODE_STROKES.length]
          return (
            <button
              key={n.id}
              type="button"
              aria-pressed={isSelected}
              onMouseEnter={() => setHoveredId(n.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setSelectedId(n.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-xs transition-[background-color,color,border-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-ring/50 max-sm:min-h-11",
                isSelected
                  ? "border-border bg-muted/70 text-foreground"
                  : "border-border/25 bg-muted/25 text-muted-foreground hover:text-foreground",
              )}
            >
              <span
                aria-hidden
                className="h-0.5 w-2.5 rounded-full transition-transform duration-200 ease-[var(--ease-snappy)]"
                style={{ backgroundColor: stroke }}
              />
              <span>{n.label}</span>
            </button>
          )
        })}
      </div>

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Nodes", value: nodes.length },
            { label: "Links", value: edges.length },
            { label: "Calls", value: totalCalls },
            { label: "Attention", value: needsAttention },
          ]}
        />
      ) : null}

      <div className="overflow-x-auto overscroll-x-contain rounded-xl border border-border/30 bg-background/60 p-2">
        <svg viewBox="0 0 500 260" className="h-auto w-full min-w-[440px]">
          {edges.map((edge, idx) => {
            const p1 = positions.get(edge.from)
            const p2 = positions.get(edge.to)
            if (!p1 || !p2) return null
            const midX = (p1.x + p2.x) / 2
            const d = `M ${p1.x} ${p1.y} C ${midX} ${p1.y}, ${midX} ${p2.y}, ${p2.x} ${p2.y}`
            const lit =
              !focusId || (connectedSet.has(edge.from) && connectedSet.has(edge.to))

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`} opacity={lit ? 1 : 0.2}>
                <path
                  d={d}
                  pathLength={1}
                  fill="none"
                  stroke={edge.active ? p2.color : "var(--muted-foreground)"}
                  strokeOpacity={edge.active ? 0.78 : 0.35}
                  strokeWidth={edge.active ? 2 : 1.3}
                  strokeDasharray={1}
                  style={{ strokeDashoffset: mounted ? 0 : 1 }}
                  className="transition-[stroke-dashoffset] duration-500 ease-[var(--ease-smooth)]"
                />
                {edge.active && !reduceMotion ? (
                  <circle r="3" fill={p2.color}>
                    <animateMotion dur="1.4s" repeatCount="indefinite" path={d} />
                  </circle>
                ) : null}
              </g>
            )
          })}

          {nodes.map((node, index) => {
            const pos = positions.get(node.id)
            if (!pos) return null
            const lit = !focusId || connectedSet.has(node.id)
            const isSelected = node.id === selectedId
            const r = node.kind === "agent" ? 7 : 5.5

            return (
              <g
                key={node.id}
                className="s02-pop-in motion-reduce:animate-none"
                style={{ animationDelay: `${Math.min(index * 35, 300)}ms` }}
              >
                <g
                  opacity={lit ? 1 : 0.25}
                  className="transition-opacity duration-300 ease-[var(--ease-smooth)]"
                  style={{ cursor: "pointer" }}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setSelectedId(node.id)}
                >
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={r + 5}
                    fill="none"
                    stroke={pos.color}
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                    className="transition-opacity duration-200 ease-[var(--ease-snappy)]"
                    opacity={isSelected ? 1 : 0}
                  />
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={r}
                    fill="var(--background)"
                    stroke={pos.color}
                    strokeWidth="2.2"
                  />
                  <text
                    x={pos.x}
                    y={pos.y - 13}
                    textAnchor="middle"
                    fontSize="10.5"
                    className="transition-opacity duration-200 ease-[var(--ease-snappy)]"
                    opacity={isSelected ? 1 : 0.75}
                    style={{
                      fill: isSelected ? "var(--foreground)" : "var(--muted-foreground)",
                      fontFamily: "var(--font-sans)",
                    }}
                  >
                    {node.label}
                  </text>
                </g>
              </g>
            )
          })}
        </svg>
      </div>

      {selected ? (
        <div
          key={selected.id}
          data-slot="agent-graph-detail"
          className="s02-pop-in flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/25 bg-muted/30 px-3 py-2 text-xs motion-reduce:animate-none"
        >
          <span className="flex items-center gap-2 text-foreground">
            <AgentMark
              name={selected.label}
              active={selected.status === "running"}
              size="sm"
            />
            <span>{selected.label}</span>
            {selected.detail ? (
              <span className="text-muted-foreground">· {selected.detail}</span>
            ) : null}
          </span>
          <span className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase tabular-nums">
            {selected.kind}
            {selected.calls !== undefined ? ` · ${selected.calls} CALLS` : ""}
            {selected.cost ? ` · ${selected.cost}` : ""}
          </span>
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { AgentGraph }
export type { AgentGraphEdge, AgentGraphNode, AgentGraphNodeKind, AgentGraphNodeStatus }
