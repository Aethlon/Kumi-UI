import * as React from "react"

import { cn } from "@kumi/utils"

import type { EntityType } from "../entity-card/entity-card.types"
import type {
  EntityGraphEdge,
  EntityGraphNode,
  EntityGraphProps,
} from "./entity-graph.types"
import { entityGraphVariants, type EntityGraphVariantProps } from "./entity-graph.variants"

const WIDTH = 640
const HEIGHT = 400
const CENTER_X = 320
const CENTER_Y = 200

const TYPE_COLORS: Record<string, string> = {
  person: "var(--rx-sky)",
  organization: "var(--rx-violet)",
  place: "var(--rx-emerald)",
  product: "var(--rx-cyan)",
  event: "var(--rx-amber)",
  concept: "var(--rx-orange)",
  other: "var(--muted-foreground)",
}

function layoutNodes(nodes: EntityGraphNode[]) {
  return nodes.map((node, index) => {
    if (node.x !== undefined && node.y !== undefined) {
      return { node, x: node.x, y: node.y }
    }
    const angle =
      nodes.length <= 1 ? 0 : -Math.PI / 2 + (index * Math.PI * 2) / nodes.length
    return {
      node,
      x: CENTER_X + 228 * Math.cos(angle),
      y: CENTER_Y + 148 * Math.sin(angle),
    }
  })
}

function nodeColor(type: EntityType | undefined) {
  return TYPE_COLORS[type ?? "other"] ?? TYPE_COLORS.other
}

/*
 * EntityGraph — entities as nodes, relations as edges. Hovering or
 * focusing a node lights its edges and dims the rest; the detail line
 * under the chart names the node, its kind and its neighbors. The SVG
 * scrolls sideways inside the card at narrow widths.
 */
function EntityGraph({
  nodes,
  edges = [],
  title = "Entity graph",
  selectedId,
  defaultSelectedId = null,
  onSelectNode,
  emptyLabel = "No entities to plot yet.",
  variant,
  size,
  className,
  ...props
}: EntityGraphProps & EntityGraphVariantProps) {
  const [hoveredId, setHoveredId] = React.useState<string | null>(null)
  const [internalId, setInternalId] = React.useState<string | null>(defaultSelectedId)
  const activeId = hoveredId ?? (selectedId !== undefined ? selectedId : internalId)

  const laidOut = React.useMemo(() => layoutNodes(nodes), [nodes])
  const byId = React.useMemo(() => {
    const map = new Map<string, { node: EntityGraphNode; x: number; y: number }>()
    for (const entry of laidOut) map.set(entry.node.id, entry)
    return map
  }, [laidOut])

  function degree(id: string) {
    return edges.filter((edge) => edge.source === id || edge.target === id).length
  }

  function neighborIds(id: string) {
    const found = new Set<string>()
    for (const edge of edges) {
      if (edge.source === id) found.add(edge.target)
      if (edge.target === id) found.add(edge.source)
    }
    return found
  }

  const active = activeId ? byId.get(activeId) : undefined
  const activeNeighbors = activeId
    ? [...neighborIds(activeId)]
        .map((id) => byId.get(id)?.node.label)
        .filter((label): label is string => Boolean(label))
    : []

  function edgeState(edge: EntityGraphEdge) {
    if (!activeId) return "idle"
    return edge.source === activeId || edge.target === activeId ? "lit" : "dim"
  }

  function nodeState(id: string) {
    if (!activeId) return "idle"
    if (id === activeId) return "lit"
    return neighborIds(activeId).has(id) ? "near" : "dim"
  }

  function pickNode(node: EntityGraphNode) {
    if (selectedId === undefined) setInternalId(node.id)
    onSelectNode?.(node)
  }

  /* Nodes fade in once on mount, staggered within the 300ms chart budget;
     delays clear afterwards so hover dimming stays immediate. */
  const [enterPhase, setEnterPhase] = React.useState(0)
  React.useEffect(() => {
    const start = window.setTimeout(() => setEnterPhase(1), 0)
    const clear = window.setTimeout(() => setEnterPhase(2), 600)
    return () => {
      window.clearTimeout(start)
      window.clearTimeout(clear)
    }
  }, [])

  return (
    <div
      data-slot="entity-graph"
      className={cn(entityGraphVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {nodes.length} NODES · {edges.length} EDGES
        </p>
      </div>

      {nodes.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
      ) : (
        <>
          <div className="overflow-x-auto overscroll-contain" onMouseLeave={() => setHoveredId(null)}>
            <svg
              viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
              role="img"
              aria-label={`${title}: ${nodes.length} entities and ${edges.length} relations`}
              className="h-auto min-w-[34rem] w-full"
            >
              {edges.map((edge, index) => {
                const from = byId.get(edge.source)
                const to = byId.get(edge.target)
                if (!from || !to) return null
                const state = edgeState(edge)
                return (
                  <g key={`${edge.source}-${edge.target}-${index}`}>
                    <line
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={state === "lit" ? "var(--brand)" : "var(--muted-foreground)"}
                      strokeWidth={state === "lit" ? 2 : 1}
                      opacity={state === "lit" ? 0.95 : state === "dim" ? 0.12 : 0.4}
                      className="transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                    />
                    {state === "lit" && edge.label ? (
                      <text
                        x={(from.x + to.x) / 2}
                        y={(from.y + to.y) / 2 - 6}
                        textAnchor="middle"
                        fill="var(--foreground)"
                        fontSize={11}
                        pointerEvents="none"
                        style={{ fontFamily: "var(--font-dotmatrix)" }}
                      >
                        {edge.label}
                      </text>
                    ) : null}
                  </g>
                )
              })}

              {laidOut.map((entry, entryIndex) => {
                const state = nodeState(entry.node.id)
                const radius = Math.min(16, 9 + degree(entry.node.id) * 1.6)
                const isActive = entry.node.id === activeId
                return (
                  <g
                    key={entry.node.id}
                    opacity={enterPhase === 0 ? 0 : state === "dim" ? 0.3 : 1}
                    className="transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                    style={{
                      transitionDelay:
                        enterPhase === 1 ? `${Math.min(240, entryIndex * 40)}ms` : undefined,
                    }}
                  >
                    <circle
                      cx={entry.x}
                      cy={entry.y}
                      r={radius + 14}
                      fill="transparent"
                      tabIndex={0}
                      role="button"
                      aria-label={`Entity ${entry.node.label}${entry.node.type ? `, ${entry.node.type}` : ""}`}
                      aria-pressed={entry.node.id === (selectedId !== undefined ? selectedId : internalId)}
                      className="cursor-pointer outline-none focus-visible:stroke-ring"
                      onMouseEnter={() => setHoveredId(entry.node.id)}
                      onFocus={() => setHoveredId(entry.node.id)}
                      onBlur={() => setHoveredId(null)}
                      onClick={() => pickNode(entry.node)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault()
                          pickNode(entry.node)
                        }
                      }}
                    >
                      <title>{entry.node.label}</title>
                    </circle>
                    <circle
                      cx={entry.x}
                      cy={entry.y}
                      r={isActive ? radius + 2.5 : radius}
                      fill={nodeColor(entry.node.type)}
                      pointerEvents="none"
                    />
                    <text
                      x={entry.x}
                      y={entry.y + radius + 16}
                      textAnchor="middle"
                      fill={isActive ? "var(--foreground)" : "var(--muted-foreground)"}
                      fontSize={12}
                      pointerEvents="none"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {entry.node.label}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          <div aria-live="polite" className="min-h-10">
            {active ? (
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <p className="text-sm font-normal text-foreground">{active.node.label}</p>
                <p className="font-dotmatrix text-xs text-brand uppercase">
                  {active.node.type ?? "entity"}
                </p>
                <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  {degree(active.node.id)} LINKS
                  {active.node.mentions !== undefined ? ` · ${active.node.mentions} MENTIONS` : ""}
                </p>
                {activeNeighbors.length > 0 ? (
                  <p className="w-full text-xs font-normal text-muted-foreground">
                    Connected to {activeNeighbors.join(", ")}.
                  </p>
                ) : null}
              </div>
            ) : (
              <p className="text-xs font-normal text-muted-foreground">
                Tap or tab to a node to trace its links.
              </p>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export { EntityGraph }
