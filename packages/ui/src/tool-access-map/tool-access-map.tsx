import { useState } from "react"

import { cn } from "@kumi/utils"

type ToolAccessState = "used" | "idle" | "failed" | "active"

interface ToolAccessMapTool {
  name: string
  state: ToolAccessState
  lastCall?: string
}

interface ToolAccessMapAgent {
  name: string
  role?: string
}

const STATE_META: Record<
  ToolAccessState,
  { label: string; stroke: string; dotClassName: string; dasharray?: string }
> = {
  used: {
    label: "Used",
    stroke: "var(--foreground)",
    dotClassName: "bg-foreground",
  },
  idle: {
    label: "Idle",
    stroke: "var(--muted-foreground)",
    dotClassName: "bg-muted-foreground/60",
    dasharray: "4 4",
  },
  failed: {
    label: "Failed",
    stroke: "var(--rx-rose)",
    dotClassName: "bg-rx-rose",
  },
  active: {
    label: "Active",
    stroke: "var(--brand)",
    dotClassName: "bg-brand",
  },
}

const WIDTH = 600
const HEIGHT = 360
const CENTER_X = 300
const CENTER_Y = 180
const RING_RX = 218
const RING_RY = 132

function ToolAccessMap({
  agent,
  tools,
  className,
}: {
  agent: ToolAccessMapAgent
  tools: ToolAccessMapTool[]
  className?: string
}) {
  const [hoveredName, setHoveredName] = useState<string | null>(null)
  const hoveredTool = tools.find((tool) => tool.name === hoveredName)

  const positioned = tools.map((tool, index) => {
    const angle =
      tools.length === 0
        ? 0
        : -Math.PI / 2 + (index * Math.PI * 2) / tools.length
    return {
      tool,
      x: CENTER_X + RING_RX * Math.cos(angle),
      y: CENTER_Y + RING_RY * Math.sin(angle),
    }
  })

  const activeCount = tools.filter((tool) => tool.state === "active").length
  const usedCount = tools.filter((tool) => tool.state === "used").length

  const summary = `${agent.name} connected to ${tools.length} tools: ${tools
    .map((tool) => `${tool.name} ${tool.state}`)
    .join(", ")}.`

  return (
    <div
      data-slot="tool-access-map"
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <p className="text-micro">Tool access</p>
        <p className="ml-auto font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {tools.length} TOOLS
        </p>
      </div>

      {tools.length === 0 ? (
        <p className="text-sm font-normal text-muted-foreground">
          No tools connected yet.
        </p>
      ) : (
        <>
          <div className="relative aspect-[5/3] w-full">
            <svg
              viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
              preserveAspectRatio="none"
              role="img"
              aria-label={summary}
              className="absolute inset-0 h-full w-full"
            >
              <ellipse
                cx={CENTER_X}
                cy={CENTER_Y}
                rx={RING_RX}
                ry={RING_RY}
                fill="none"
                stroke="var(--border)"
                strokeDasharray="2 5"
                opacity={0.6}
              />
              {positioned.map(({ tool, x, y }) => {
                const meta = STATE_META[tool.state]
                const isActiveState = tool.state === "active"
                const isHovered = hoveredName === tool.name
                return (
                  <g key={`link-${tool.name}`}>
                    <line
                      x1={CENTER_X}
                      y1={CENTER_Y}
                      x2={x}
                      y2={y}
                      stroke={meta.stroke}
                      strokeWidth={isHovered ? 1.8 : 1.3}
                      strokeDasharray={meta.dasharray}
                      opacity={hoveredName && !isHovered ? 0.25 : 0.85}
                      className={cn(
                        "transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                        isActiveState && "s02-breathe",
                      )}
                    />
                    {isActiveState ? (
                      <circle
                        cx={x}
                        cy={y}
                        r={10}
                        fill="var(--brand)"
                        opacity={0.18}
                        className="s02-breathe"
                      />
                    ) : null}
                    <circle cx={x} cy={y} r={4} fill={meta.stroke} />
                  </g>
                )
              })}
              <circle cx={CENTER_X} cy={CENTER_Y} r={5} fill="var(--brand)" />
            </svg>

            <div className="absolute top-1/2 left-1/2 min-w-28 -translate-x-1/2 -translate-y-1/2 rounded-xl bg-popover px-3.5 py-3 text-center shadow-[var(--shadow-card)]">
              <p className="truncate text-sm font-normal text-foreground">
                {agent.name}
              </p>
              {agent.role ? (
                <p className="mt-0.5 truncate font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                  {agent.role}
                </p>
              ) : null}
              <p
                key={`${activeCount}/${usedCount}`}
                className="mt-1.5 font-dotmatrix text-[0.6rem] text-brand tabular-nums motion-safe:animate-[s02-pop-in_200ms_var(--ease-smooth)] motion-reduce:animate-none"
              >
                {activeCount} ACTIVE · {usedCount} USED
              </p>
            </div>

            {positioned.map(({ tool, x, y }) => {
              const meta = STATE_META[tool.state]
              const isHovered = hoveredName === tool.name
              return (
                <button
                  key={tool.name}
                  type="button"
                  title={
                    tool.lastCall
                      ? `${tool.name}: ${tool.lastCall}`
                      : `${tool.name}: ${meta.label.toLowerCase()}`
                  }
                  aria-label={`${tool.name}, ${meta.label.toLowerCase()}${tool.lastCall ? `, last call ${tool.lastCall}` : ""}`}
                  onMouseEnter={() => setHoveredName(tool.name)}
                  onMouseLeave={() => setHoveredName(null)}
                  onFocus={() => setHoveredName(tool.name)}
                  onBlur={() => setHoveredName(null)}
                  className={cn(
                    "absolute inline-flex min-h-11 min-w-11 max-w-[42%] -translate-x-1/2 -translate-y-1/2 items-center justify-center gap-1.5 rounded-full bg-popover px-2.5 py-1.5 shadow-[var(--shadow-surface)] transition-[transform,color] duration-200 ease-[var(--ease-snappy)] outline-none hover:scale-[1.04] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none",
                    isHovered && "scale-[1.04] text-foreground",
                  )}
                  style={{
                    left: `${(x / WIDTH) * 100}%`,
                    top: `${(y / HEIGHT) * 100}%`,
                  }}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "size-1.5 shrink-0 rounded-full",
                      meta.dotClassName,
                      tool.state === "active" && "s02-breathe",
                    )}
                  />
                  <span className="truncate text-xs font-normal text-foreground">
                    {tool.name}
                  </span>
                </button>
              )
            })}
          </div>

          <div
            aria-live="polite"
            className="flex items-center justify-between gap-3 rounded-lg bg-muted px-3 py-2"
          >
            <span className="min-w-0 truncate text-sm font-normal text-foreground">
              {hoveredTool ? hoveredTool.name : "Tool detail"}
            </span>
            <span
              key={hoveredTool ? `${hoveredTool.name}-${hoveredTool.state}` : "none"}
              className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-safe:animate-[s02-pop-in_200ms_var(--ease-snappy)] motion-reduce:transition-none motion-reduce:animate-none"
            >
              {hoveredTool
                ? `${STATE_META[hoveredTool.state].label.toUpperCase()} · ${hoveredTool.lastCall ?? "NO CALL RECORDED"}`
                : "HOVER OR FOCUS A TOOL"}
            </span>
          </div>

          <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
            {(Object.keys(STATE_META) as ToolAccessState[]).map((state) => {
              const meta = STATE_META[state]
              return (
                <li
                  key={state}
                  className="inline-flex items-center gap-1.5 text-xs font-normal text-muted-foreground"
                >
                  {state === "idle" ? (
                    <span
                      aria-hidden
                      className="w-5 border-t border-dashed border-muted-foreground"
                    />
                  ) : (
                    <span
                      aria-hidden
                      className={cn(
                        "h-px w-5",
                        meta.dotClassName,
                        state === "active" && "s02-breathe",
                      )}
                    />
                  )}
                  {meta.label}
                </li>
              )
            })}
          </ul>
        </>
      )}
    </div>
  )
}

export { ToolAccessMap }
export type { ToolAccessMapAgent, ToolAccessMapTool, ToolAccessState }
