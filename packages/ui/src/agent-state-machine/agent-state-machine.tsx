import * as React from "react"
import { Graph } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

type AgentStateNodeState = "current" | "done" | "pending"

interface AgentStateNode {
  id: string
  label: string
  state?: AgentStateNodeState
}

interface AgentStateTransition {
  from: string
  to: string
  count: number
}

const VIEW_WIDTH = 600
const NODE_X = 20
const NODE_W = 248
const NODE_H = 46
const PITCH = 72
const PAD_TOP = 18
const NODE_RIGHT = NODE_X + NODE_W

function cubicMidpoint(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  x3: number,
  y3: number,
) {
  return {
    x: (x0 + 3 * x1 + 3 * x2 + x3) / 8,
    y: (y0 + 3 * y1 + 3 * y2 + y3) / 8,
  }
}

function AgentStateMachine({
  nodes,
  transitions,
  title = "State machine",
  className,
}: {
  nodes: AgentStateNode[]
  transitions: AgentStateTransition[]
  title?: string
  className?: string
}) {
  const rawId = React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const markerId = (kind: string) => `agent-state-machine-${rawId}-${kind}`

  const indexById = new Map(nodes.map((node, index) => [node.id, index]))
  const centerY = (index: number) => PAD_TOP + index * PITCH + NODE_H / 2
  const height = nodes.length === 0 ? 72 : PAD_TOP + (nodes.length - 1) * PITCH + NODE_H + 16

  const pairOccurrences = new Map<string, number>()
  const edges = transitions.flatMap((transition, index) => {
    const fromIndex = indexById.get(transition.from)
    const toIndex = indexById.get(transition.to)
    if (fromIndex === undefined || toIndex === undefined) return []
    const pairKey = `${transition.from}->${transition.to}`
    const occurrence = pairOccurrences.get(pairKey) ?? 0
    pairOccurrences.set(pairKey, occurrence + 1)

    const y1 = centerY(fromIndex)
    const y2 = centerY(toIndex)
    const isSelf = fromIndex === toIndex
    const toState = nodes[toIndex].state ?? "pending"
    const stroke = toState === "current" ? "var(--brand)" : "var(--muted-foreground)"
    const dx = 84 + Math.abs(y2 - y1) * 0.16 + occurrence * 22

    if (isSelf) {
      const c1x = NODE_RIGHT + 46 + occurrence * 14
      const c1y = y1 - 24
      const c2x = NODE_RIGHT + 46 + occurrence * 14
      const c2y = y1 + 24
      const mid = cubicMidpoint(NODE_RIGHT, y1 - 9, c1x, c1y, c2x, c2y, NODE_RIGHT, y1 + 9)
      return [
        {
          key: index,
          d: `M ${NODE_RIGHT} ${y1 - 9} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${NODE_RIGHT} ${y1 + 9}`,
          stroke,
          marker: toState === "current" ? "brand" : "muted",
          midX: mid.x,
          midY: mid.y,
          count: transition.count,
        },
      ]
    }

    const c1x = NODE_RIGHT + dx
    const c2x = NODE_RIGHT + dx
    const mid = cubicMidpoint(NODE_RIGHT, y1, c1x, y1, c2x, y2, NODE_RIGHT, y2)
    return [
      {
        key: index,
        d: `M ${NODE_RIGHT} ${y1} C ${c1x} ${y1}, ${c2x} ${y2}, ${NODE_RIGHT} ${y2}`,
        stroke,
        marker: toState === "current" ? "brand" : "muted",
        midX: mid.x,
        midY: mid.y,
        count: transition.count,
      },
    ]
  })

  return (
    <div
      data-slot="agent-state-machine"
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Graph weight="light" className="size-4 shrink-0 text-brand" aria-hidden />
          <p className="text-sm font-normal text-foreground">{title}</p>
        </div>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {nodes.length} STATES · {transitions.length} TRANSITIONS
        </p>
      </div>

      {nodes.length === 0 ? (
        <p className="text-sm font-normal text-muted-foreground">No states recorded for this run yet.</p>
      ) : (
        <svg
          viewBox={`0 0 ${VIEW_WIDTH} ${height}`}
          role="img"
          aria-label={`${title}: ${nodes.length} states, ${transitions.length} transitions`}
          className="h-auto w-full"
        >
          <title>{title}</title>
          <defs>
            <marker
              id={markerId("muted")}
              markerWidth="9"
              markerHeight="9"
              refX="7"
              refY="4.5"
              orient="auto"
            >
              <path d="M0,0 L9,4.5 L0,9 z" style={{ fill: "var(--muted-foreground)" }} />
            </marker>
            <marker
              id={markerId("brand")}
              markerWidth="9"
              markerHeight="9"
              refX="7"
              refY="4.5"
              orient="auto"
            >
              <path d="M0,0 L9,4.5 L0,9 z" style={{ fill: "var(--brand)" }} />
            </marker>
          </defs>

          {edges.map((edge) => (
            <g key={edge.key}>
              <path
                d={edge.d}
                fill="none"
                stroke={edge.stroke}
                strokeWidth="1.5"
                strokeOpacity="0.75"
                markerEnd={`url(#${markerId(edge.marker)})`}
              />
              {edge.count > 0 ? (
                <g>
                  <circle
                    cx={edge.midX}
                    cy={edge.midY}
                    r={11 + Math.max(0, String(edge.count).length - 1) * 3}
                    fill="var(--brand)"
                  />
                  <text
                    x={edge.midX}
                    y={edge.midY + 4}
                    textAnchor="middle"
                    fontSize="11"
                    style={{ fill: "var(--brand-foreground)", fontFamily: "var(--font-dotmatrix)" }}
                  >
                    {edge.count}
                  </text>
                </g>
              ) : null}
            </g>
          ))}

          {nodes.map((node, index) => {
            const state = node.state ?? "pending"
            const y = PAD_TOP + index * PITCH
            const labelFill =
              state === "pending" ? "var(--muted-foreground)" : state === "done" ? "var(--muted-foreground)" : "var(--foreground)"
            const dotFill =
              state === "current"
                ? "var(--brand)"
                : state === "done"
                  ? "var(--muted-foreground)"
                  : "none"
            return (
              <g key={node.id}>
                {state === "current" ? (
                  <rect
                    x={NODE_X - 5}
                    y={y - 5}
                    width={NODE_W + 10}
                    height={NODE_H + 10}
                    rx="14"
                    fill="none"
                    stroke="var(--brand)"
                    strokeWidth="1.5"
                    className="s02-breathe"
                  />
                ) : null}
                <rect
                  x={NODE_X}
                  y={y}
                  width={NODE_W}
                  height={NODE_H}
                  rx="12"
                  fill={state === "pending" ? "none" : "var(--muted)"}
                  stroke={
                    state === "current"
                      ? "var(--brand)"
                      : state === "pending"
                        ? "var(--muted-foreground)"
                        : "none"
                  }
                  strokeOpacity={state === "pending" ? 0.45 : undefined}
                  strokeWidth={state === "current" ? 2 : 1.5}
                  strokeDasharray={state === "pending" ? "5 4" : undefined}
                />
                <circle
                  cx={NODE_X + 20}
                  cy={y + NODE_H / 2}
                  r="5"
                  fill={dotFill}
                  stroke={state === "pending" ? "var(--muted-foreground)" : "none"}
                  strokeOpacity="0.5"
                />
                <text
                  x={NODE_X + 36}
                  y={y + NODE_H / 2 + 5}
                  fontSize="13"
                  style={{ fill: labelFill, fontFamily: "var(--font-sans)" }}
                >
                  {node.label}
                </text>
                <text
                  x={NODE_X + NODE_W - 14}
                  y={y + NODE_H / 2 + 4}
                  textAnchor="end"
                  fontSize="9"
                  style={{
                    fill: state === "current" ? "var(--brand)" : "var(--muted-foreground)",
                    fontFamily: "var(--font-dotmatrix)",
                    letterSpacing: "0.08em",
                  }}
                >
                  {state.toUpperCase()}
                </text>
              </g>
            )
          })}
        </svg>
      )}

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5" aria-label="State legend">
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span aria-hidden className="size-2 rounded-full bg-brand" /> CURRENT
        </span>
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span aria-hidden className="size-2 rounded-full bg-muted-foreground/60" /> DONE
        </span>
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span aria-hidden className="size-2 rounded-full border border-dashed border-muted-foreground/60" /> PENDING
        </span>
      </div>
    </div>
  )
}

export { AgentStateMachine }
export type { AgentStateNode, AgentStateNodeState, AgentStateTransition }
