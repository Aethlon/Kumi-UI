import * as React from "react"
import { ShareNetworkIcon as ShareNetwork } from "@kumi/icons"

import { cn } from "@kumi/utils"

import {
  memoryGraphViewVariants,
  type MemoryGraphViewVariantProps,
} from "./memory-graph-view.variants"
import type {
  MemoryGraphViewNode,
  MemoryGraphViewNodeKind,
  MemoryGraphViewProps,
} from "./memory-graph-view.types"

const KIND_FILL: Record<MemoryGraphViewNodeKind, string> = {
  entity: "var(--brand)",
  concept: "var(--rx-sky)",
  source: "var(--rx-emerald)",
  memory: "var(--rx-violet)",
}

const KIND_DOT: Record<MemoryGraphViewNodeKind, string> = {
  entity: "bg-brand",
  concept: "bg-rx-sky",
  source: "bg-rx-emerald",
  memory: "bg-rx-violet",
}

const WIDTH = 560
const HEIGHT = 272
const CX = WIDTH / 2
const CY = HEIGHT / 2
const RX = 196
const RY = 92

interface PlacedNode extends MemoryGraphViewNode {
  x: number
  y: number
  radius: number
}

/*
 * MemoryGraphView — a compact, selectable node map of remembered entities.
 * Unlike the radial MemoryGraph (agent at centre, tools hanging off it),
 * nodes sit on one ring sized by their connection count; selecting a node
 * lights its edges and prints its counts below in dot-matrix. The node
 * list under the SVG is the keyboard path to the same selection.
 */
function MemoryGraphView({
  nodes,
  edges,
  title = "Memory graph",
  defaultSelectedId,
  selectedId,
  onNodeSelect,
  className,
  variant,
  size = "md",
  ...props
}: MemoryGraphViewProps & MemoryGraphViewVariantProps) {
  const [internalId, setInternalId] = React.useState<string | null>(
    defaultSelectedId ?? nodes[0]?.id ?? null,
  )
  const activeId = selectedId ?? internalId

  const placed: PlacedNode[] = nodes.map((node, index) => {
    const angle =
      nodes.length === 0
        ? 0
        : -Math.PI / 2 + (index * Math.PI * 2) / nodes.length
    return {
      ...node,
      x: CX + RX * Math.cos(angle),
      y: CY + RY * Math.sin(angle),
      radius: 9 + Math.min(14, Math.max(0, node.connections) * 1.6),
    }
  })

  const byId = new Map(placed.map((node) => [node.id, node]))
  const active = placed.find((node) => node.id === activeId) ?? null
  const activeEdges = active
    ? edges.filter((edge) => edge.from === active.id || edge.to === active.id)
    : []

  const kindCounts = placed.reduce<Record<string, number>>((acc, node) => {
    acc[node.kind] = (acc[node.kind] ?? 0) + 1
    return acc
  }, {})

  function select(node: MemoryGraphViewNode) {
    if (selectedId === undefined) setInternalId(node.id)
    onNodeSelect?.(node)
  }

  return (
    <div
      data-slot="memory-graph-view"
      className={cn(memoryGraphViewVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2">
        <ShareNetwork size={16} weight="light" className="text-muted-foreground" aria-hidden />
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {title}
        </p>
        <p className="font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
          {nodes.length} NODES · {edges.length} LINKS
        </p>
      </div>

      {nodes.length === 0 ? (
        <p className="pt-3 text-sm font-normal text-muted-foreground">
          No nodes to map yet.
        </p>
      ) : (
        <>
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            role="img"
            aria-label={`Memory graph with ${nodes.length} nodes and ${edges.length} links`}
            className="mt-2 h-auto w-full min-w-0"
          >
            {edges.map((edge, index) => {
              const from = byId.get(edge.from)
              const to = byId.get(edge.to)
              if (!from || !to) return null
              const highlighted =
                active !== null &&
                (edge.from === active.id || edge.to === active.id)
              return (
                <line
                  key={`${edge.from}-${edge.to}-${index}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={highlighted ? "var(--brand)" : "var(--border)"}
                  strokeWidth={highlighted ? 2 : 1}
                  className="s02-reveal transition-[stroke,stroke-width] duration-200 ease-[var(--ease-snappy)] motion-reduce:animate-none motion-reduce:transition-none"
                  style={{ animationDelay: `${Math.min(index, 8) * 30}ms` }}
                />
              )
            })}
            {placed.map((node, index) => {
              const isActive = node.id === active?.id
              return (
                <g
                  key={node.id}
                  onClick={() => select(node)}
                  className="s02-pop-in cursor-pointer outline-none motion-reduce:animate-none"
                  style={{ animationDelay: `${Math.min(index, 8) * 35}ms` }}
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.radius}
                    fill={KIND_FILL[node.kind]}
                    fillOpacity={isActive ? 1 : 0.55}
                    stroke="var(--background)"
                    strokeWidth={isActive ? 2 : 1}
                    className="transition-[fill-opacity,stroke-width] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                  >
                    <title>{`${node.label}: ${node.connections} connections`}</title>
                  </circle>
                  <text
                    x={node.x}
                    y={node.y + node.radius + 14}
                    textAnchor="middle"
                    fontSize="11"
                    fill="var(--foreground)"
                  >
                    {node.label}
                  </text>
                </g>
              )
            })}
          </svg>

          <div className="mt-1 flex flex-wrap gap-1.5" aria-label="Graph nodes">
            {placed.map((node) => {
              const isActive = node.id === active?.id
              return (
                <button
                  key={node.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => select(node)}
                  className={cn(
                    "inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-normal outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none sm:min-h-0",
                    isActive
                      ? "bg-accent text-accent-foreground"
                      : "bg-muted/60 text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span aria-hidden className={cn("size-2 shrink-0 rounded-lg", KIND_DOT[node.kind])} />
                  <span className="truncate">{node.label}</span>
                  <span className="font-dotmatrix text-[0.65rem] tabular-nums">
                    {node.connections}
                  </span>
                </button>
              )
            })}
          </div>

          <p
            aria-live="polite"
            className="mt-3 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums"
          >
            {Object.entries(kindCounts)
              .map(([kind, count]) => `${kind.toUpperCase()} ${count}`)
              .join(" · ")}
            {active
              ? ` · SELECTED ${active.label.toUpperCase()} / ${active.connections} LINKS`
              : ""}
          </p>

          {active ? (
            <div className="s02-reveal mt-2 rounded-lg bg-muted/60 px-2.5 py-2">
              <p className="text-sm font-normal text-foreground">{active.label}</p>
              {active.detail ? (
                <p className="mt-0.5 text-xs font-normal text-muted-foreground">
                  {active.detail}
                </p>
              ) : null}
              {activeEdges.length > 0 ? (
                <p className="mt-1 font-dotmatrix text-[0.65rem] text-muted-foreground">
                  {activeEdges
                    .map((edge) => {
                      const otherId = edge.from === active.id ? edge.to : edge.from
                      return byId.get(otherId)?.label ?? otherId
                    })
                    .join(" → ")}
                </p>
              ) : null}
            </div>
          ) : null}
        </>
      )}
    </div>
  )
}

export { MemoryGraphView }
