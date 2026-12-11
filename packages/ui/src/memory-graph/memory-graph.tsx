import * as React from "react"

import { cn } from "@kumi/utils"

interface MemoryGraphMemory {
  label: string
  kind?: string
  source?: string
  time?: string
}

interface MemoryGraphTool {
  label: string
  /** Label of the memory this tool hangs off; defaults round-robin. */
  memory?: string
  source?: string
  time?: string
}

type GraphNodeKind = "memory" | "tool"

interface HoveredNode {
  kind: GraphNodeKind
  label: string
}

const KIND_COLORS: Record<string, string> = {
  semantic: "var(--brand)",
  episodic: "var(--rx-sky)",
  procedural: "var(--rx-violet)",
}

const WIDTH = 600
const HEIGHT = 340
const CENTER_X = 300
const CENTER_Y = 168
const MEMORY_RX = 122
const MEMORY_RY = 104
const TOOL_RX = 196
const TOOL_RY = 142

function pointOnRing(rx: number, ry: number, angle: number) {
  return {
    x: CENTER_X + rx * Math.cos(angle),
    y: CENTER_Y + ry * Math.sin(angle),
  }
}

function anchorFor(x: number): "start" | "middle" | "end" {
  if (x < CENTER_X - 36) return "end"
  if (x > CENTER_X + 36) return "start"
  return "middle"
}

function labelOffset(x: number, y: number) {
  const dx = x - CENTER_X
  const dy = y - CENTER_Y
  if (Math.abs(dx) >= Math.abs(dy)) {
    return { dx: dx >= 0 ? 11 : -11, dy: 4 }
  }
  return { dx: 0, dy: dy >= 0 ? 20 : -12 }
}

/*
 * MemoryGraph — radial memory map. The agent sits in the middle, memories
 * ring it on solid spokes, and tools hang off their memory on dashed links.
 * Hovering or focusing a node lights up its links and fills the detail
 * card in the corner with the node's source and time.
 */
function MemoryGraph({
  memories,
  tools = [],
  agentLabel = "Agent",
  title = "Memory graph",
  highlighted: controlledHighlighted,
  defaultHighlighted = null,
  onHighlightChange,
  className,
}: {
  memories: MemoryGraphMemory[]
  tools?: MemoryGraphTool[]
  agentLabel?: string
  title?: string
  /** Controlled highlighted node. Omit for uncontrolled (see defaultHighlighted). */
  highlighted?: HoveredNode | null
  defaultHighlighted?: HoveredNode | null
  onHighlightChange?: (node: HoveredNode | null) => void
  className?: string
}) {
  const [internalHovered, setInternalHovered] =
    React.useState<HoveredNode | null>(defaultHighlighted)
  const hovered = controlledHighlighted !== undefined ? controlledHighlighted : internalHovered

  function setHovered(next: HoveredNode | null) {
    if (controlledHighlighted === undefined) setInternalHovered(next)
    onHighlightChange?.(next)
  }

  const memoryNodes = memories.map((memory, index) => {
    const angle =
      memories.length === 0
        ? 0
        : -Math.PI / 2 + (index * Math.PI * 2) / memories.length
    const pos = pointOnRing(MEMORY_RX, MEMORY_RY, angle)
    return { memory, angle, ...pos }
  })

  const toolLinks = tools.map((tool, index) => {
    const ownerIndex = tool.memory
      ? Math.max(
          0,
          memoryNodes.findIndex((node) => node.memory.label === tool.memory),
        )
      : memoryNodes.length > 0
        ? index % memoryNodes.length
        : 0
    const owner = memoryNodes[ownerIndex]
    const siblings = tools.filter(
      (candidate, candidateIndex) =>
        (candidate.memory
          ? memoryNodes.findIndex(
              (node) => node.memory.label === candidate.memory,
            )
          : memoryNodes.length > 0
            ? candidateIndex % memoryNodes.length
            : 0) === ownerIndex,
    )
    const siblingIndex = siblings.indexOf(tool)
    const spread =
      (siblingIndex - (siblings.length - 1) / 2) * 0.34
    const angle = (owner?.angle ?? -Math.PI / 2) + spread
    const pos = pointOnRing(TOOL_RX, TOOL_RY, angle)
    return { tool, owner, ...pos }
  })

  const hoveredMemory =
    hovered?.kind === "memory"
      ? memories.find((memory) => memory.label === hovered.label)
      : undefined
  const hoveredTool =
    hovered?.kind === "tool"
      ? tools.find((tool) => tool.label === hovered.label)
      : undefined
  const detailKind = hoveredMemory
    ? (hoveredMemory.kind ?? "memory")
    : hoveredTool
      ? "tool"
      : null
  const detailSource = hoveredMemory?.source ?? hoveredTool?.source
  const detailTime = hoveredMemory?.time ?? hoveredTool?.time

  function memoryLinkState(label: string) {
    if (!hovered) return "idle"
    if (hovered.kind === "memory") {
      return hovered.label === label ? "lit" : "dim"
    }
    const link = toolLinks.find((entry) => entry.tool.label === hovered.label)
    return link?.owner?.memory.label === label ? "lit" : "dim"
  }

  function toolLinkState(label: string) {
    if (!hovered) return "idle"
    if (hovered.kind === "tool") {
      return hovered.label === label ? "lit" : "dim"
    }
    const link = toolLinks.find((entry) => entry.tool.label === label)
    return link?.owner?.memory.label === hovered.label ? "lit" : "dim"
  }

  return (
    <div
      data-slot="memory-graph"
      data-highlighted-kind={hovered?.kind}
      data-highlighted-label={hovered?.label}
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {memories.length} MEMORIES · {tools.length} TOOLS
        </p>
      </div>

      {memories.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">
          Nothing remembered yet.
        </p>
      ) : (
        <div
          className="relative"
          onMouseLeave={() => setHovered(null)}
        >
          <svg
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            role="img"
            aria-label={`${title}: ${memories.length} memories and ${tools.length} tools around ${agentLabel}`}
            className="h-auto w-full motion-safe:s02-dialog-in"
          >
            <ellipse
              cx={CENTER_X}
              cy={CENTER_Y}
              rx={MEMORY_RX}
              ry={MEMORY_RY}
              fill="none"
              stroke="var(--border)"
              strokeDasharray="2 5"
              opacity={0.6}
            />

            {memoryNodes.map((node) => {
              const state = memoryLinkState(node.memory.label)
              return (
                <line
                  key={`spoke-${node.memory.label}`}
                  x1={CENTER_X}
                  y1={CENTER_Y}
                  x2={node.x}
                  y2={node.y}
                  stroke={state === "lit" ? "var(--brand)" : "var(--muted-foreground)"}
                  strokeWidth={state === "lit" ? 1.6 : 1}
                  opacity={state === "lit" ? 0.95 : state === "dim" ? 0.12 : 0.4}
                  className="transition-opacity duration-200 ease-[var(--ease-snappy)]"
                />
              )
            })}

            {toolLinks.map((link) => {
              if (!link.owner) return null
              const state = toolLinkState(link.tool.label)
              return (
                <line
                  key={`tool-link-${link.tool.label}`}
                  x1={link.owner.x}
                  y1={link.owner.y}
                  x2={link.x}
                  y2={link.y}
                  stroke={state === "lit" ? "var(--brand)" : "var(--muted-foreground)"}
                  strokeWidth={state === "lit" ? 1.6 : 1}
                  strokeDasharray="3 3"
                  opacity={state === "lit" ? 0.95 : state === "dim" ? 0.12 : 0.45}
                  className="transition-opacity duration-200 ease-[var(--ease-snappy)]"
                />
              )
            })}

            <circle cx={CENTER_X} cy={CENTER_Y} r={19} fill="var(--brand)" />
            <text
              x={CENTER_X}
              y={CENTER_Y + 34}
              textAnchor="middle"
              fill="var(--muted-foreground)"
              fontSize={10}
              letterSpacing={1.5}
              style={{ fontFamily: "var(--font-dotmatrix)" }}
            >
              {agentLabel.toUpperCase()}
            </text>

            {toolLinks.map((link) => {
              const offset = labelOffset(link.x, link.y)
              const isHovered =
                hovered?.kind === "tool" && hovered.label === link.tool.label
              const dimmed = hovered !== null && !isHovered && toolLinkState(link.tool.label) === "dim"
              return (
                <g
                  key={`tool-${link.tool.label}`}
                  opacity={dimmed ? 0.35 : 1}
                  className="transition-opacity duration-200 ease-[var(--ease-snappy)]"
                >
                  <circle
                    cx={link.x}
                    cy={link.y}
                    r={16}
                    fill="transparent"
                    tabIndex={0}
                    role="button"
                    aria-label={`Tool ${link.tool.label}`}
                    className="cursor-pointer outline-none focus-visible:[stroke:var(--ring)] focus-visible:[stroke-width:2px]"
                    onMouseEnter={() =>
                      setHovered({ kind: "tool", label: link.tool.label })
                    }
                    onFocus={() =>
                      setHovered({ kind: "tool", label: link.tool.label })
                    }
                    onBlur={() => setHovered(null)}
                  >
                    <title>{link.tool.label}</title>
                  </circle>
                  <circle
                    cx={link.x}
                    cy={link.y}
                    r={isHovered ? 6 : 4.5}
                    fill="var(--muted-foreground)"
                    pointerEvents="none"
                    className="transition-all duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                  />
                  <text
                    x={link.x + offset.dx}
                    y={link.y + offset.dy}
                    textAnchor={anchorFor(link.x)}
                    fill={isHovered ? "var(--foreground)" : "var(--muted-foreground)"}
                    fontSize={11}
                    pointerEvents="none"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {link.tool.label}
                  </text>
                </g>
              )
            })}

            {memoryNodes.map((node) => {
              const offset = labelOffset(node.x, node.y)
              const isHovered =
                hovered?.kind === "memory" &&
                hovered.label === node.memory.label
              const dimmed =
                hovered !== null && memoryLinkState(node.memory.label) === "dim"
              const color =
                KIND_COLORS[(node.memory.kind ?? "").toLowerCase()] ??
                "var(--rx-amber)"
              return (
                <g
                  key={`memory-${node.memory.label}`}
                  opacity={dimmed ? 0.35 : 1}
                  className="transition-opacity duration-200 ease-[var(--ease-snappy)]"
                >
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={18}
                    fill="transparent"
                    tabIndex={0}
                    role="button"
                    aria-label={`Memory ${node.memory.label}${node.memory.kind ? `, ${node.memory.kind}` : ""}`}
                    className="cursor-pointer outline-none focus-visible:[stroke:var(--ring)] focus-visible:[stroke-width:2px]"
                    onMouseEnter={() =>
                      setHovered({ kind: "memory", label: node.memory.label })
                    }
                    onFocus={() =>
                      setHovered({ kind: "memory", label: node.memory.label })
                    }
                    onBlur={() => setHovered(null)}
                  >
                    <title>{node.memory.label}</title>
                  </circle>
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isHovered ? 8 : 6}
                    fill={color}
                    pointerEvents="none"
                    className="transition-all duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                  />
                  <text
                    x={node.x + offset.dx}
                    y={node.y + offset.dy}
                    textAnchor={anchorFor(node.x)}
                    fill="var(--foreground)"
                    fontSize={12}
                    pointerEvents="none"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {node.memory.label}
                  </text>
                </g>
              )
            })}
          </svg>

          <div
            aria-live="polite"
            className="pointer-events-none absolute top-1 right-1 w-44 rounded-lg bg-popover p-2.5 shadow-[var(--shadow-card)]"
          >
            {hovered ? (
              <div className="grid gap-1.5">
                <p className="truncate text-sm font-normal text-foreground">
                  {hovered.label}
                </p>
                {detailKind ? (
                  <p className="font-dotmatrix text-[0.65rem] tracking-widest text-brand uppercase">
                    {detailKind}
                  </p>
                ) : null}
                {detailSource || detailTime ? (
                  <div className="grid gap-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {detailSource ? (
                      <p className="flex justify-between gap-2">
                        <span className="tracking-widest">SOURCE</span>
                        <span className="truncate text-foreground">
                          {detailSource}
                        </span>
                      </p>
                    ) : null}
                    {detailTime ? (
                      <p className="flex justify-between gap-2">
                        <span className="tracking-widest">TIME</span>
                        <span className="text-foreground">{detailTime}</span>
                      </p>
                    ) : null}
                  </div>
                ) : (
                  <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                    NO DETAIL SAVED
                  </p>
                )}
              </div>
            ) : (
              <div className="grid gap-1">
                <p className="text-micro">Detail</p>
                <p className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                  {memories.length} MEMORIES · {tools.length} TOOLS
                </p>
                <p className="text-xs font-normal text-muted-foreground">
                  Hover or focus a node to trace its links.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export { MemoryGraph }
export type { HoveredNode, MemoryGraphMemory, MemoryGraphTool }
