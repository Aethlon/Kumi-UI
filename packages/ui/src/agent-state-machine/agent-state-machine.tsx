import * as React from "react"
import { GraphIcon as Graph } from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { cn } from "@kumi/utils"

type AgentStateNodeState = "pending" | "current" | "done"

interface AgentStateNode {
  id: string
  label: string
  state?: AgentStateNodeState
}

interface AgentStateTransition {
  from: string
  to: string
  count?: number
}

const VIEW_WIDTH = 520
const NODE_X = 96
const NODE_W = 244
/* 44px tall keeps every state node a full touch target. */
const NODE_H = 44
const PITCH = 62
const PAD_TOP = 16

function AgentStateMachine({
  nodes,
  transitions,
  title = "State machine",
  subtitle,
  showTelemetry = true,
  className,
}: {
  nodes: AgentStateNode[]
  transitions: AgentStateTransition[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const uid = React.useId().replace(/:/g, "")
  const [selectedId, setSelectedId] = React.useState<string | null>(
    () => nodes.find((n) => n.state === "current")?.id ?? nodes[0]?.id ?? null,
  )

  const indexById = new Map(nodes.map((n, i) => [n.id, i]))
  const currentId = nodes.find((n) => n.state === "current")?.id
  const height = PAD_TOP * 2 + Math.max(0, nodes.length - 1) * PITCH + NODE_H

  const centerY = (index: number) => PAD_TOP + index * PITCH + NODE_H / 2
  const markerId = (kind: "muted" | "active") => `${uid}-${kind}`

  const backEdges = transitions
    .map((tr) => {
      const fi = indexById.get(tr.from)
      const ti = indexById.get(tr.to)
      if (fi === undefined || ti === undefined || fi <= ti) return null
      return { tr, fi, ti }
    })
    .filter((e): e is NonNullable<typeof e> => e !== null)

  let backSlot = 0
  const backLane = (fi: number, ti: number) => {
    const idx = backEdges.findIndex((e) => e.fi === fi && e.ti === ti)
    const slot = idx >= 0 ? idx : backSlot++
    return NODE_X + NODE_W + 30 + slot * 34
  }

  const edges = transitions
    .map((tr, index) => {
      const fi = indexById.get(tr.from)
      const ti = indexById.get(tr.to)
      if (fi === undefined || ti === undefined) return null
      const active =
        selectedId === tr.from ||
        selectedId === tr.to ||
        (selectedId === null && tr.from === currentId)
      const count = tr.count ?? 0

      if (fi === ti) {
        const y = centerY(fi)
        const rightX = NODE_X + NODE_W
        const loopX = rightX + 34
        return {
          key: `${tr.from}-${tr.to}-${index}`,
          from: tr.from,
          to: tr.to,
          d: `M ${rightX} ${y - 10} C ${loopX} ${y - 16}, ${loopX} ${y + 16}, ${rightX + 3} ${y + 10}`,
          midX: loopX + 4,
          midY: y,
          active,
          count,
        }
      }

      if (ti > fi) {
        const y1 = centerY(fi) + NODE_H / 2
        const y2 = centerY(ti) - NODE_H / 2 - 3
        if (ti === fi + 1) {
          const x = NODE_X + NODE_W / 2
          return {
            key: `${tr.from}-${tr.to}-${index}`,
            from: tr.from,
            to: tr.to,
            d: `M ${x} ${y1} L ${x} ${y2}`,
            midX: x,
            midY: (y1 + y2) / 2,
            active,
            count,
          }
        }
        const laneX = Math.max(20, NODE_X - 30 - (ti - fi) * 14)
        const sy = centerY(fi)
        const ey = centerY(ti)
        return {
          key: `${tr.from}-${tr.to}-${index}`,
          from: tr.from,
          to: tr.to,
          d: `M ${NODE_X} ${sy} C ${laneX} ${sy}, ${laneX} ${ey}, ${NODE_X - 3} ${ey}`,
          midX: laneX + 10,
          midY: (sy + ey) / 2,
          active,
          count,
        }
      }

      const laneX = Math.min(VIEW_WIDTH - 22, backLane(fi, ti))
      const rightX = NODE_X + NODE_W
      const sy = centerY(fi)
      const ey = centerY(ti)
      return {
        key: `${tr.from}-${tr.to}-${index}`,
        from: tr.from,
        to: tr.to,
        d: `M ${rightX} ${sy} C ${laneX} ${sy}, ${laneX} ${ey}, ${rightX + 3} ${ey}`,
        midX: laneX - 4,
        midY: (sy + ey) / 2,
        active,
        count,
      }
    })
    .filter((e): e is NonNullable<typeof e> => e !== null)

  const loopCount = transitions.filter((t) => t.from === t.to).length
  const selectedNode = nodes.find((n) => n.id === selectedId)
  const outgoing = transitions.filter((t) => t.from === selectedId)

  return (
    <AgentSurface
      data-slot="agent-state-machine"
      aria-label={title}
      className={cn("max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={<Graph size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={currentId ? "running" : "done"}
            label={currentId ?? "Settled"}
          />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "States", value: nodes.length },
            { label: "Transitions", value: transitions.length },
            { label: "Current", value: currentId ?? "—" },
            { label: "Self-loops", value: loopCount },
          ]}
        />
      ) : null}

      {nodes.length === 0 ? (
        <p className="py-4 text-center text-xs text-muted-foreground">
          No states recorded for this run yet.
        </p>
      ) : (
        <svg
          viewBox={`0 0 ${VIEW_WIDTH} ${height}`}
          role="img"
          aria-label={`${title}: ${nodes.length} states, ${transitions.length} transitions`}
          className="h-auto w-full"
        >
          <defs>
            <marker
              id={markerId("muted")}
              markerWidth="8"
              markerHeight="8"
              refX="6.5"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 z" style={{ fill: "var(--muted-foreground)" }} />
            </marker>
            <marker
              id={markerId("active")}
              markerWidth="8"
              markerHeight="8"
              refX="6.5"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 z" style={{ fill: "var(--brand)" }} />
            </marker>
          </defs>

          <g className="s02-list-in">
          {edges.map((edge) => (
            <g key={edge.key}>
              <path
                d={edge.d}
                fill="none"
                stroke={edge.active ? "var(--brand)" : "var(--muted-foreground)"}
                strokeWidth={edge.active ? "1.6" : "1.2"}
                strokeOpacity={edge.active ? "0.9" : "0.45"}
                markerEnd={`url(#${markerId(edge.active ? "active" : "muted")})`}
                className="transition-[stroke,stroke-width,stroke-opacity] duration-200 ease-[var(--ease-snappy)]"
              />
              {edge.count > 0 ? (
                <g>
                  <circle
                    cx={edge.midX}
                    cy={edge.midY}
                    r={10 + Math.max(0, String(edge.count).length - 1) * 3}
                    fill={edge.active ? "var(--foreground)" : "var(--card)"}
                    stroke="var(--border)"
                    strokeWidth="1"
                    className="transition-[fill] duration-200 ease-[var(--ease-snappy)]"
                  />
                  <text
                    x={edge.midX}
                    y={edge.midY + 3.5}
                    textAnchor="middle"
                    fontSize="10"
                    style={{
                      fill: edge.active ? "var(--background)" : "var(--foreground)",
                      fontFamily: "var(--font-dotmatrix)",
                    }}
                  >
                    {edge.count}
                  </text>
                </g>
              ) : null}
            </g>
          ))}
          </g>

          <g className="s02-list-in">
          {nodes.map((node, index) => {
            const state = node.state ?? "pending"
            const y = PAD_TOP + index * PITCH
            const isSelected = selectedId === node.id
            const isCurrent = state === "current"
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.label}, ${state}`}
                aria-pressed={isSelected}
                data-selected={isSelected || undefined}
                data-state={state}
                className="cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault()
                    setSelectedId(node.id)
                  }
                }}
                onClick={() => setSelectedId(node.id)}
              >
                {isCurrent ? (
                  <rect
                    x={NODE_X - 4}
                    y={y - 4}
                    width={NODE_W + 8}
                    height={NODE_H + 8}
                    rx="11"
                    fill="none"
                    stroke="var(--brand)"
                    strokeOpacity="0.5"
                    strokeWidth="1.25"
                    className="s02-breathe"
                  />
                ) : null}
                <rect
                  x={NODE_X}
                  y={y}
                  width={NODE_W}
                  height={NODE_H}
                  rx="8"
                  fill={isCurrent ? "var(--foreground)" : state === "pending" ? "var(--background)" : "var(--muted)"}
                  stroke={isSelected || state === "pending" ? "var(--foreground)" : "var(--border)"}
                  strokeOpacity={isSelected ? 0.85 : 0.45}
                  strokeWidth={isSelected ? 1.5 : 1}
                  strokeDasharray={state === "pending" ? "4 4" : undefined}
                  className="transition-[fill,stroke,stroke-width,stroke-opacity] duration-200 ease-[var(--ease-snappy)]"
                />
                {/* State hue lives on this indicator; the word stays in the node. */}
                <rect
                  x={NODE_X + 7}
                  y={y + 11}
                  width={2.5}
                  height={NODE_H - 22}
                  rx={1.25}
                  fill={
                    state === "done"
                      ? "var(--rx-emerald)"
                      : state === "current"
                        ? "var(--rx-sky)"
                        : "var(--muted-foreground)"
                  }
                  className="transition-[fill] duration-200 ease-[var(--ease-snappy)]"
                />
                <text
                  x={NODE_X + 18}
                  y={y + NODE_H / 2 + 4.5}
                  fontSize="12.5"
                  style={{
                    fill: isCurrent ? "var(--background)" : "var(--foreground)",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {node.label}
                </text>
                <text
                  x={NODE_X + NODE_W - 14}
                  y={y + NODE_H / 2 + 3.5}
                  textAnchor="end"
                  fontSize="9"
                  style={{
                    fill: isCurrent ? "var(--background)" : "var(--muted-foreground)",
                    fontFamily: "var(--font-dotmatrix)",
                    letterSpacing: "0.08em",
                  }}
                >
                  {state.toUpperCase()}
                </text>
              </g>
            )
          })}
          </g>
        </svg>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2 text-xs">
        <span className="font-dotmatrix text-foreground">
          {selectedNode ? selectedNode.label : "Select state"}
        </span>
        <span className="font-dotmatrix text-muted-foreground tabular-nums">
          {outgoing.length > 0
            ? `OUT → ${outgoing.map((o) => `${o.to}${o.count ? ` (${o.count})` : ""}`).join(", ")}`
            : "TERMINAL / NO OUTGOING"}
        </span>
      </div>
    </AgentSurface>
  )
}

export { AgentStateMachine }
export type { AgentStateNode, AgentStateNodeState, AgentStateTransition }
