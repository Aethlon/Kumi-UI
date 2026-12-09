import * as React from "react"
import { cn } from "@kumi/utils"

type AgentBranchStatus = "done" | "running" | "waiting"

interface AgentBranchNode {
  id: string
  label: string
  status: AgentBranchStatus
  duration?: string
  detail?: string
}

interface AgentBranchLane {
  id: string
  agent: string
  forkAfter?: number
  rejoinsAt?: number
  nodes: AgentBranchNode[]
}

const LANE_OPACITY = [1, 0.72, 0.52, 0.36]

function AgentBranches({
  lanes,
  title = "Execution branches",
  className,
}: {
  lanes: AgentBranchLane[]
  title?: string
  className?: string
}) {
  const [selectedId, setSelectedId] = React.useState<string | null>(
    () => lanes.flatMap((l) => l.nodes).find((n) => n.status === "running")?.id ?? lanes[0]?.nodes[0]?.id ?? null,
  )

  const selectedNode = React.useMemo(
    () => lanes.flatMap((l) => l.nodes.map((n) => ({ ...n, agent: l.agent }))).find((n) => n.id === selectedId),
    [lanes, selectedId],
  )

  const maxSteps = Math.max(
    1,
    ...lanes.map((lane) => (lane.forkAfter ?? 0) + lane.nodes.length + 1),
  )
  const lanePitch = 48
  const stepWidth = 104
  const padX = 28
  const width = Math.max(420, padX * 2 + (maxSteps - 1) * stepWidth)
  const height = Math.max(88, lanes.length * lanePitch + 24)

  return (
    <section
      data-slot="agent-branches"
      aria-label={title}
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {lanes.length} LANES · FORK / JOIN
        </p>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="min-w-[420px]">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full"
            role="img"
            aria-label={`${title} graph with ${lanes.length} branches`}
          >
            {lanes.map((lane, laneIndex) => {
              const y = 24 + laneIndex * lanePitch
              const startStep = lane.forkAfter ?? 0
              const startX = padX + startStep * stepWidth
              const endStep = startStep + Math.max(0, lane.nodes.length - 1)
              const endX = padX + endStep * stepWidth
              const alpha = LANE_OPACITY[laneIndex % LANE_OPACITY.length]

              return (
                <g key={lane.id}>
                  {/* Fork curve from lead lane (0) */}
                  {laneIndex > 0 && lane.forkAfter !== undefined ? (
                    <path
                      d={`M ${padX + lane.forkAfter * stepWidth - stepWidth * 0.65} 24 C ${startX - 36} 24, ${startX - 36} ${y}, ${startX} ${y}`}
                      fill="none"
                      stroke="var(--foreground)"
                      strokeOpacity={0.35}
                      strokeWidth={1.5}
                    />
                  ) : null}

                  {/* Main lane rail */}
                  <line
                    x1={startX}
                    y1={y}
                    x2={endX}
                    y2={y}
                    stroke="var(--foreground)"
                    strokeOpacity={alpha * 0.45}
                    strokeWidth={2}
                    strokeLinecap="round"
                  />

                  {/* Join curve back to lead lane */}
                  {laneIndex > 0 && lane.rejoinsAt !== undefined ? (
                    <path
                      d={`M ${endX} ${y} C ${endX + 36} ${y}, ${padX + lane.rejoinsAt * stepWidth - 36} 24, ${padX + lane.rejoinsAt * stepWidth} 24`}
                      fill="none"
                      stroke="var(--foreground)"
                      strokeOpacity={0.35}
                      strokeDasharray={
                        lane.nodes.some((n) => n.status === "running" || n.status === "waiting")
                          ? "4 4"
                          : undefined
                      }
                      strokeWidth={1.5}
                    />
                  ) : null}

                  <text
                    x={startX}
                    y={y - 12}
                    fill="var(--muted-foreground)"
                    className="font-dotmatrix text-[9px] uppercase"
                  >
                    {lane.agent}
                  </text>

                  {lane.nodes.map((node, idx) => {
                    const cx = padX + (startStep + idx) * stepWidth
                    const isSelected = node.id === selectedId
                    const isRunning = node.status === "running"
                    const isDone = node.status === "done"
                    return (
                      <g
                        key={node.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`${lane.agent}: ${node.label} (${node.status})`}
                        aria-pressed={isSelected}
                        onClick={() => setSelectedId(node.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault()
                            setSelectedId(node.id)
                          }
                        }}
                        className="cursor-pointer outline-none"
                      >
                        {isRunning ? (
                          <circle
                            cx={cx}
                            cy={y}
                            r={11}
                            fill="none"
                            stroke="var(--foreground)"
                            strokeOpacity={0.35}
                            strokeWidth={1.5}
                            className="s02-breathe"
                          />
                        ) : null}
                        <circle
                          cx={cx}
                          cy={y}
                          r={isSelected ? 7.5 : 6}
                          fill={isDone || isRunning ? "var(--foreground)" : "var(--card)"}
                          fillOpacity={isDone ? 0.85 : 1}
                          stroke="var(--foreground)"
                          strokeWidth={isSelected ? 2 : 1.5}
                          strokeOpacity={node.status === "waiting" ? 0.45 : 1}
                        />
                        <text
                          x={cx}
                          y={y + 18}
                          textAnchor="middle"
                          fill={isSelected ? "var(--foreground)" : "var(--muted-foreground)"}
                          className="font-dotmatrix text-[9.5px]"
                        >
                          {node.label}
                        </text>
                      </g>
                    )
                  })}
                </g>
              )
            })}
          </svg>
        </div>
      </div>

      {selectedNode ? (
        <div className="s02-pop-in flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/45 px-3 py-2.5">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-normal text-foreground">
              <span className="font-dotmatrix uppercase text-muted-foreground">
                {selectedNode.agent} ·{" "}
              </span>
              {selectedNode.label}
            </p>
            {selectedNode.detail ? (
              <p className="mt-0.5 text-xs text-muted-foreground">{selectedNode.detail}</p>
            ) : null}
          </div>
          <span className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase tabular-nums">
            {selectedNode.status}
            {selectedNode.duration ? ` · ${selectedNode.duration}` : ""}
          </span>
        </div>
      ) : null}
    </section>
  )
}

export { AgentBranches }
export type { AgentBranchLane, AgentBranchNode, AgentBranchStatus }
