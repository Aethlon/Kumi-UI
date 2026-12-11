import * as React from "react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import type { KnowledgeEdge, KnowledgeGraphProps, KnowledgeNode } from "./knowledge-graph.types"
import {
  knowledgeGraphVariants,
  type KnowledgeGraphVariantProps,
} from "./knowledge-graph.variants"

const WIDTH = 560
const HEIGHT = 300
const CENTER_X = 280
const CENTER_Y = 150

const KIND_COLORS: Record<string, string> = {
  person: "var(--rx-sky)",
  organization: "var(--rx-violet)",
  org: "var(--rx-violet)",
  place: "var(--rx-emerald)",
  product: "var(--rx-cyan)",
  event: "var(--rx-amber)",
  concept: "var(--rx-orange)",
}

const FALLBACK_COLORS = [
  "var(--brand)",
  "var(--rx-sky)",
  "var(--rx-emerald)",
  "var(--rx-amber)",
  "var(--rx-violet)",
  "var(--rx-cyan)",
]

function colorForKind(kind: string | undefined, index: number) {
  const known = KIND_COLORS[(kind ?? "").toLowerCase()]
  return known ?? FALLBACK_COLORS[index % FALLBACK_COLORS.length]
}

function layoutNodes(nodes: KnowledgeNode[]) {
  return nodes.map((node, index) => {
    if (node.x !== undefined && node.y !== undefined) return { node, x: node.x, y: node.y }
    const angle = nodes.length <= 1 ? 0 : -Math.PI / 2 + (index * Math.PI * 2) / nodes.length
    return {
      node,
      x: CENTER_X + 196 * Math.cos(angle),
      y: CENTER_Y + 104 * Math.sin(angle),
    }
  })
}

/*
 * KnowledgeGraph — a compact labeled graph with a kind legend. Clicking a
 * legend chip isolates that kind; hovering a node lights its relations and
 * the readout spells them out as subject → object triples.
 */
function KnowledgeGraph({
  nodes,
  edges = [],
  title = "Knowledge graph",
  selectedId,
  defaultSelectedId = null,
  onSelectNode,
  emptyLabel = "No knowledge to plot yet.",
  variant,
  size,
  className,
  ...props
}: KnowledgeGraphProps & KnowledgeGraphVariantProps) {
  const [hoveredId, setHoveredId] = React.useState<string | null>(null)
  const [internalId, setInternalId] = React.useState<string | null>(defaultSelectedId)
  const [kindFilter, setKindFilter] = React.useState<string | null>(null)
  const activeId = hoveredId ?? (selectedId !== undefined ? selectedId : internalId)

  const laidOut = React.useMemo(() => layoutNodes(nodes), [nodes])
  const byId = React.useMemo(() => {
    const map = new Map<string, { node: KnowledgeNode; x: number; y: number }>()
    for (const entry of laidOut) map.set(entry.node.id, entry)
    return map
  }, [laidOut])

  const kinds = React.useMemo(() => {
    const found: string[] = []
    for (const node of nodes) {
      const kind = node.kind ?? "other"
      if (!found.includes(kind)) found.push(kind)
    }
    return found
  }, [nodes])

  function kindColor(kind: string) {
    return colorForKind(kind, kinds.indexOf(kind))
  }

  function nodeDimmed(node: KnowledgeNode) {
    if (kindFilter && (node.kind ?? "other") !== kindFilter) return true
    if (!activeId) return false
    if (node.id === activeId) return false
    return !edges.some(
      (edge) =>
        (edge.source === activeId && edge.target === node.id) ||
        (edge.target === activeId && edge.source === node.id),
    )
  }

  function edgeState(edge: KnowledgeEdge) {
    if (kindFilter) {
      const from = byId.get(edge.source)?.node
      const to = byId.get(edge.target)?.node
      if (
        (from && (from.kind ?? "other") !== kindFilter) ||
        (to && (to.kind ?? "other") !== kindFilter)
      ) {
        return "dim"
      }
    }
    if (!activeId) return "idle"
    return edge.source === activeId || edge.target === activeId ? "lit" : "dim"
  }

  const active = activeId ? byId.get(activeId) : undefined
  const activeRelations = activeId
    ? edges
        .filter((edge) => edge.source === activeId || edge.target === activeId)
        .map((edge) => {
          const fromLabel = byId.get(edge.source)?.node.label ?? edge.source
          const toLabel = byId.get(edge.target)?.node.label ?? edge.target
          return `${fromLabel} ${edge.label} ${toLabel}`
        })
    : []

  function pickNode(node: KnowledgeNode) {
    if (selectedId === undefined) setInternalId(node.id)
    onSelectNode?.(node)
  }

  return (
    <div
      data-slot="knowledge-graph"
      data-active-node={activeId ?? undefined}
      data-kind-filter={kindFilter ?? undefined}
      className={cn(knowledgeGraphVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {nodes.length} NODES · {edges.length} RELATIONS
        </p>
      </div>

      {kinds.length > 0 ? (
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by kind">
          <Button
            type="button"
            size="sm"
            variant={kindFilter === null ? "secondary" : "ghost"}
            aria-pressed={kindFilter === null}
            onClick={() => setKindFilter(null)}
            className="min-h-11"
          >
            All kinds
          </Button>
          {kinds.map((kind) => (
            <Button
              key={kind}
              type="button"
              size="sm"
              variant={kindFilter === kind ? "secondary" : "ghost"}
              aria-pressed={kindFilter === kind}
              onClick={() => setKindFilter(kindFilter === kind ? null : kind)}
              className="min-h-11"
            >
              <span
                aria-hidden
                className="size-2 shrink-0 rounded-full"
                style={{ backgroundColor: kindColor(kind) }}
              />
              {kind}
            </Button>
          ))}
        </div>
      ) : null}

      {nodes.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
      ) : (
        <>
          <div className="overflow-x-auto" onMouseLeave={() => setHoveredId(null)}>
            <svg
              viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
              role="img"
              aria-label={`${title}: ${nodes.length} nodes and ${edges.length} labeled relations across ${kinds.length} kinds`}
              className="h-auto min-w-[30rem] w-full motion-safe:s02-dialog-in"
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
                      opacity={state === "lit" ? 0.95 : state === "dim" ? 0.1 : 0.4}
                      className="transition-opacity duration-200 ease-[var(--ease-snappy)]"
                    />
                    <text
                      x={(from.x + to.x) / 2}
                      y={(from.y + to.y) / 2 - 5}
                      textAnchor="middle"
                      fill={state === "lit" ? "var(--foreground)" : "var(--muted-foreground)"}
                      fontSize={10}
                      opacity={state === "dim" ? 0.25 : 0.9}
                      pointerEvents="none"
                      style={{ fontFamily: "var(--font-dotmatrix)" }}
                    >
                      {edge.label}
                    </text>
                  </g>
                )
              })}

              {laidOut.map((entry) => {
                const dimmed = nodeDimmed(entry.node)
                const isActive = entry.node.id === activeId
                return (
                  <g
                    key={entry.node.id}
                    opacity={dimmed ? 0.25 : 1}
                    className="transition-opacity duration-200 ease-[var(--ease-snappy)]"
                  >
                    <circle
                      cx={entry.x}
                      cy={entry.y}
                      r={17}
                      fill="transparent"
                      tabIndex={0}
                      role="button"
                      aria-label={`Node ${entry.node.label}${entry.node.kind ? `, ${entry.node.kind}` : ""}`}
                      aria-pressed={
                        entry.node.id === (selectedId !== undefined ? selectedId : internalId)
                      }
                      className="cursor-pointer outline-none focus-visible:[stroke:var(--ring)] focus-visible:[stroke-width:2px]"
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
                      r={isActive ? 9.5 : 7}
                      fill={colorForKind(entry.node.kind, kinds.indexOf(entry.node.kind ?? "other"))}
                      pointerEvents="none"
                      className="transition-all duration-200 ease-[var(--ease-snappy)]"
                    />
                    <text
                      x={entry.x}
                      y={entry.y + 22}
                      textAnchor="middle"
                      fill={isActive ? "var(--foreground)" : "var(--muted-foreground)"}
                      fontSize={11}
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
              <div key={active.node.id} className="grid gap-1 motion-safe:s02-dialog-in">
                <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <span className="text-sm font-normal text-foreground">{active.node.label}</span>
                  <span className="font-dotmatrix text-xs text-brand uppercase">
                    {active.node.kind ?? "node"}
                  </span>
                </p>
                {activeRelations.length > 0 ? (
                  <p className="text-xs font-normal text-muted-foreground">
                    {activeRelations.join(" · ")}
                  </p>
                ) : (
                  <p className="font-dotmatrix text-xs text-muted-foreground">NO RELATIONS</p>
                )}
              </div>
            ) : (
              <p className="text-xs font-normal text-muted-foreground">
                Hover, focus, or pick a node — or choose a kind to isolate part of the graph.
              </p>
            )}
          </div>

          {kinds.length > 0 ? (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1" aria-label="Legend">
              {kinds.map((kind) => (
                <span key={kind} className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden
                    className="size-2 rounded-full"
                    style={{ backgroundColor: kindColor(kind) }}
                  />
                  <span className="font-dotmatrix text-xs text-muted-foreground uppercase">
                    {kind}
                  </span>
                </span>
              ))}
            </div>
          ) : null}
        </>
      )}
    </div>
  )
}

export { KnowledgeGraph }
