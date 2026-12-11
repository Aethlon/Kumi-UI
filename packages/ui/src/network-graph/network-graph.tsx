import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

export type NetworkTone =
  | "sky"
  | "emerald"
  | "amber"
  | "rose"
  | "violet"
  | "cyan"
  | "orange"
  | "brand"
  | "neutral"

export interface NetworkNode {
  id: string
  label: string
  /** Position in a 0–100 x 0–62 field; the graph scales to its container. */
  x: number
  y: number
  group?: string
  tone?: NetworkTone
}

export interface NetworkEdge {
  id?: string
  source: string
  target: string
  label?: string
  weight?: number
}

const networkGraphVariants = cva("w-full", {
  variants: {
    variant: {
      default: "",
      quiet: "",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type NetworkGraphVariantProps = VariantProps<typeof networkGraphVariants>

const toneDot: Record<NetworkTone, string> = {
  sky: "bg-rx-sky",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  rose: "bg-rx-rose",
  violet: "bg-rx-violet",
  cyan: "bg-rx-cyan",
  orange: "bg-rx-orange",
  brand: "bg-brand",
  neutral: "bg-muted-foreground",
}

const W = 100
const H = 62

export interface NetworkGraphProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onSelect"
> {
  nodes: NetworkNode[]
  edges: NetworkEdge[]
  selectedId?: string
  defaultSelectedId?: string
  onSelectionChange?: (id: string, node: NetworkNode) => void
  /** Hide the selected-node readout line under the graph. */
  hideReadout?: boolean
  "aria-label"?: string
}

function NetworkGraph({
  nodes,
  edges,
  selectedId: selectedIdProp,
  defaultSelectedId,
  onSelectionChange,
  hideReadout = false,
  variant,
  size = "md",
  className,
  "aria-label": ariaLabel,
  ...props
}: NetworkGraphProps & NetworkGraphVariantProps) {
  const [internalId, setInternalId] = React.useState(defaultSelectedId ?? "")
  const [hoveredId, setHoveredId] = React.useState<string | null>(null)
  const selectedId = selectedIdProp ?? internalId
  const activeId = hoveredId ?? (selectedId || null)
  const activeNode = nodes.find((node) => node.id === activeId) ?? null

  const edgeKey = (edge: NetworkEdge, index: number) =>
    edge.id ?? `${edge.source}-${edge.target}-${index}`

  const isEdgeActive = (edge: NetworkEdge) =>
    activeId !== null && (edge.source === activeId || edge.target === activeId)

  const connectionsOf = (id: string) =>
    edges.filter((edge) => edge.source === id || edge.target === id)

  const select = (node: NetworkNode) => {
    if (selectedIdProp === undefined) setInternalId(node.id)
    onSelectionChange?.(node.id, node)
  }

  if (nodes.length === 0) {
    return (
      <div
        data-slot="network-graph"
        className={cn(
          networkGraphVariants({ variant, size }),
          "rounded-lg border border-border/35 bg-muted/40 px-4 py-6 text-center font-normal text-muted-foreground",
          className,
        )}
        {...props}
      >
        No network data.
      </div>
    )
  }

  const groups = [...new Set(nodes.map((node) => node.group).filter(Boolean))]

  return (
    <div
      data-slot="network-graph"
      role="group"
      aria-label={
        ariaLabel ??
        `Network graph, ${nodes.length} nodes and ${edges.length} connections`
      }
      className={cn(networkGraphVariants({ variant, size }), className)}
      {...props}
    >
      <div className="relative w-full overflow-hidden rounded-lg border border-border/35 bg-card/60">
        <div className="relative aspect-[100/62] w-full">
          <svg
            aria-hidden
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            {edges.map((edge, index) => {
              const from = nodes.find((node) => node.id === edge.source)
              const to = nodes.find((node) => node.id === edge.target)
              if (!from || !to) return null
              const active = isEdgeActive(edge)
              return (
                <line
                  key={edgeKey(edge, index)}
                  data-edge={edgeKey(edge, index)}
                  data-active={active || undefined}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={active ? "var(--brand)" : "var(--border)"}
                  strokeOpacity={activeId === null ? 0.9 : active ? 1 : 0.25}
                  strokeWidth={active ? 0.55 : 0.3}
                  vectorEffect="non-scaling-stroke"
                  className="transition-[stroke,stroke-opacity] duration-[var(--duration-micro)] ease-[var(--ease-snappy)]"
                />
              )
            })}
          </svg>

          {/* Midpoint label for highlighted labelled edges */}
          {edges.map((edge, index) => {
            if (!edge.label || !isEdgeActive(edge)) return null
            const from = nodes.find((node) => node.id === edge.source)
            const to = nodes.find((node) => node.id === edge.target)
            if (!from || !to) return null
            return (
              <span
                key={`label-${edgeKey(edge, index)}`}
                aria-hidden
                className="font-dotmatrix absolute -translate-x-1/2 -translate-y-1/2 animate-[s02-fade-in_180ms_var(--ease-snappy)] rounded-md border border-brand/40 bg-background px-1.5 py-0.5 text-xs font-normal text-foreground tabular-nums motion-reduce:animate-none"
                style={{
                  left: `${((from.x + to.x) / 2 / W) * 100}%`,
                  top: `${((from.y + to.y) / 2 / H) * 100}%`,
                }}
              >
                {edge.label}
              </span>
            )
          })}

          {nodes.map((node) => {
            const isActive = node.id === activeId
            const dimmed = activeId !== null && !isActive && !connectionsOf(node.id).some((e) => isEdgeActive(e))
            const connections = connectionsOf(node.id).length
            return (
              <button
                key={node.id}
                type="button"
                data-node={node.id}
                aria-pressed={node.id === selectedId}
                aria-label={`${node.label}, ${connections} connection${connections === 1 ? "" : "s"}`}
                onClick={() => select(node)}
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(node.id)}
                onBlur={() => setHoveredId(null)}
                style={{
                  left: `${(node.x / W) * 100}%`,
                  top: `${(node.y / H) * 100}%`,
                }}
                className={cn(
                  "absolute flex min-h-11 -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-full border bg-card px-2.5 py-1 font-normal whitespace-nowrap text-foreground transition-[border-color,background-color,opacity,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.97] motion-safe:hover:-translate-y-[calc(50%-1px)] motion-reduce:transition-none",
                  size === "sm" ? "text-xs" : "text-sm",
                  isActive
                    ? "border-brand bg-accent"
                    : "border-border/35 hover:border-border hover:bg-accent/60",
                  dimmed ? "opacity-40" : "opacity-100",
                )}
              >
                <span
                  aria-hidden
                  className={cn("size-2 shrink-0 rounded-full", toneDot[node.tone ?? "neutral"])}
                />
                {node.label}
              </button>
            )
          })}
        </div>
      </div>

      {groups.length > 0 ? (
        <ul aria-label="Groups" className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          {groups.map((group) => {
            const member = nodes.find((node) => node.group === group)
            return (
              <li
                key={group}
                className="flex items-center gap-1.5 text-xs font-normal text-muted-foreground"
              >
                <span
                  aria-hidden
                  className={cn("size-2 rounded-full", toneDot[member?.tone ?? "neutral"])}
                />
                {group}
                <span className="font-dotmatrix tabular-nums">
                  {nodes.filter((node) => node.group === group).length}
                </span>
              </li>
            )
          })}
        </ul>
      ) : null}

      {hideReadout ? null : (
        <p
          aria-live="polite"
          className="mt-2 text-center text-xs font-normal text-muted-foreground"
        >
          {activeNode ? (
            <>
              <span className="text-foreground">{activeNode.label}</span>
              {` · ${connectionsOf(activeNode.id).length} connection${connectionsOf(activeNode.id).length === 1 ? "" : "s"}`}
              {connectionsOf(activeNode.id).length > 0
                ? ` · ${connectionsOf(activeNode.id)
                    .map((edge) =>
                      edge.source === activeNode.id ? edge.target : edge.source,
                    )
                    .map((id) => nodes.find((node) => node.id === id)?.label ?? id)
                    .join(", ")}`
                : ""}
            </>
          ) : (
            "Select a node to highlight its connections."
          )}
        </p>
      )}
    </div>
  )
}

export { NetworkGraph, networkGraphVariants }
