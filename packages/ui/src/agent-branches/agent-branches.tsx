import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  GitBranchIcon as GitBranch,
  PlayIcon as Play,
} from "@kumi/icons"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

type AgentBranchStatus = "done" | "running" | "waiting"

interface AgentBranchNode {
  id: string
  label: string
  status: AgentBranchStatus
  duration?: string
  detail?: string
  contextKept?: string
}

interface AgentBranchLane {
  id: string
  agent: string
  forkAfter?: number
  rejoinsAt?: number
  nodes: AgentBranchNode[]
}

const LANE_ALPHA = [1, 0.72, 0.52, 0.36]
const LANE_HUE = ["var(--brand)", "var(--rx-violet)", "var(--rx-cyan)", "var(--rx-orange)"]

/* Status hues mirror AgentStatusPill: done=emerald, running=sky, waiting=amber. */
function nodeHue(status: AgentBranchStatus) {
  if (status === "done") return "var(--rx-emerald)"
  if (status === "running") return "var(--rx-sky)"
  return "var(--rx-amber)"
}

function AgentBranches({
  lanes,
  title = "Execution branches",
  subtitle,
  showTelemetry = true,
  className,
}: {
  lanes: AgentBranchLane[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const [selectedId, setSelectedId] = React.useState<string | null>(
    () =>
      lanes.flatMap((l) => l.nodes).find((n) => n.status === "running")?.id ??
      lanes[0]?.nodes[0]?.id ??
      null,
  )
  const [replaying, setReplaying] = React.useState(false)
  const [cursorStep, setCursorStep] = React.useState<number>(99)

  const maxSteps = Math.max(
    1,
    ...lanes.map((lane) => (lane.forkAfter ?? 0) + lane.nodes.length + 1),
  )

  React.useEffect(() => {
    if (!replaying) return
    const timer = window.setInterval(() => {
      setCursorStep((prev) => {
        if (prev >= maxSteps) {
          setReplaying(false)
          return maxSteps
        }
        return prev + 1
      })
    }, 450)
    return () => window.clearInterval(timer)
  }, [replaying, maxSteps])

  const selectedNode = React.useMemo(
    () =>
      lanes
        .flatMap((l) => l.nodes.map((n) => ({ ...n, agent: l.agent })))
        .find((n) => n.id === selectedId),
    [lanes, selectedId],
  )

  const lanePitch = 52
  const stepWidth = 112
  const padX = 34
  const topRuler = 26
  const width = Math.max(460, padX * 2 + (maxSteps - 1) * stepWidth)
  const height = Math.max(108, topRuler + lanes.length * lanePitch + 18)
  const activeStepCap = Math.min(maxSteps, cursorStep)
  const elapsedSec = Math.round((activeStepCap / maxSteps) * 64)
  const runningBranches = lanes.filter((l) =>
    l.nodes.some((n) => n.status === "running"),
  ).length

  return (
    <AgentSurface
      data-slot="agent-branches"
      aria-label={title}
      className={cn("max-w-2xl", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className="grid size-7 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <GitBranch size={15} weight="light" aria-hidden />
          </span>
        }
        title={title}
        subtitle={subtitle}
        right={
          <div className="flex items-center gap-1.5">
            <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
              0:{String(elapsedSec).padStart(2, "0")} / 1:04
            </span>
            <Button
              size="xs"
              variant="secondary"
              onClick={() => {
                setCursorStep(1)
                setReplaying(true)
              }}
              data-replaying={replaying || undefined}
              aria-label="Replay branch execution"
              className="gap-1 max-sm:min-h-11"
            >
              {replaying ? (
                <ArrowCounterClockwise size={12} weight="light" className="animate-spin" />
              ) : (
                <Play size={11} weight="fill" />
              )}
              Replay
            </Button>
          </div>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Lanes", value: `${lanes.length} parallel` },
            { label: "Active branches", value: runningBranches },
            {
              label: "Join gate",
              value: (
                <span key={runningBranches > 0 ? "holding" : "joined"} className="s02-pop-in inline-block">
                  {runningBranches > 0 ? "Lead holding" : "All rejoined"}
                </span>
              ),
            },
          ]}
        />
      ) : null}

      <div className="overflow-x-auto overscroll-contain pb-1">
        <div className="min-w-[460px]">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full"
            role="img"
            aria-label={`${title} fork/join graph`}
          >
            {/* Top time ruler */}
            {["-45s", "-30s", "-15s", "now"].map((tick, idx) => {
              const x = padX + (idx / 3) * (width - padX * 2)
              const isNow = tick === "now"
              return (
                <g key={tick}>
                  <line
                    x1={x}
                    y1={topRuler - 4}
                    x2={x}
                    y2={height - 6}
                    stroke="var(--foreground)"
                    strokeOpacity={isNow ? 0.28 : 0.08}
                    strokeDasharray={isNow ? undefined : "2 3"}
                  />
                  <text
                    x={x}
                    y={14}
                    textAnchor="middle"
                    fill={isNow ? "var(--foreground)" : "var(--muted-foreground)"}
                    className="font-dotmatrix text-[8.5px]"
                  >
                    {tick}
                  </text>
                </g>
              )
            })}

            {lanes.map((lane, laneIndex) => {
              const y = topRuler + 26 + laneIndex * lanePitch
              const leadY = topRuler + 26
              const startStep = lane.forkAfter ?? 0
              const startX = padX + startStep * stepWidth
              const endStep = startStep + Math.max(0, lane.nodes.length - 1)
              const endX = padX + endStep * stepWidth
              const alpha = LANE_ALPHA[laneIndex % LANE_ALPHA.length]
              const laneHue = LANE_HUE[laneIndex % LANE_HUE.length]
              const laneVisible = startStep <= activeStepCap

              return (
                <g
                  key={lane.id}
                  data-lane={lane.id}
                  style={{
                    opacity: laneVisible ? 1 : 0.2,
                    animationDelay: `${Math.min(laneIndex * 90, 270)}ms`,
                  }}
                  className="transition-opacity duration-300 motion-safe:s02-reveal"
                >
                  {laneIndex > 0 && lane.forkAfter !== undefined ? (
                    <path
                      d={`M ${Math.max(padX, startX - stepWidth * 0.72)} ${leadY} C ${startX - 30} ${leadY}, ${startX - 30} ${y}, ${startX} ${y}`}
                      fill="none"
                      stroke={laneHue}
                      strokeOpacity={0.55}
                      strokeWidth={1.6}
                    />
                  ) : null}

                  <line
                    x1={startX}
                    y1={y}
                    x2={endX}
                    y2={y}
                    stroke={laneHue}
                    strokeOpacity={alpha * 0.55}
                    strokeWidth={2}
                    strokeLinecap="round"
                  />

                  {laneIndex > 0 && lane.rejoinsAt !== undefined ? (
                    <path
                      d={`M ${endX} ${y} C ${endX + 34} ${y}, ${padX + lane.rejoinsAt * stepWidth - 34} ${leadY}, ${padX + lane.rejoinsAt * stepWidth} ${leadY}`}
                      fill="none"
                      stroke={laneHue}
                      strokeOpacity={0.45}
                      strokeDasharray={
                        lane.nodes.some((n) => n.status !== "done")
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
                    const stepAt = startStep + idx
                    const cx = padX + stepAt * stepWidth
                    const isSelected = node.id === selectedId
                    const reached = stepAt <= activeStepCap
                    const isRunning = reached && node.status === "running"
                    const isDone = reached && node.status === "done"
                    const hue = nodeHue(node.status)
                    return (
                      <g
                        key={node.id}
                        data-node={node.id}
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
                        className="cursor-pointer rounded-full outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                      >
                        <circle cx={cx} cy={y} r={22} fill="transparent" aria-hidden />
                        {isRunning ? (
                          <circle
                            cx={cx}
                            cy={y}
                            r={11.5}
                            fill="none"
                            stroke={hue}
                            strokeOpacity={0.45}
                            strokeWidth={1.5}
                            className="s02-breathe"
                          />
                        ) : null}
                        <circle
                          cx={cx}
                          cy={y}
                          r={isSelected ? 7.5 : 6}
                          fill={isDone || isRunning ? hue : "var(--card)"}
                          fillOpacity={isDone ? 0.88 : 1}
                          stroke={hue}
                          strokeWidth={isSelected ? 2 : 1.5}
                          strokeOpacity={!reached || node.status === "waiting" ? 0.45 : 1}
                          className="transition-[r,stroke-width,fill,stroke-opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                        />
                        <text
                          x={cx}
                          y={y + 18}
                          textAnchor="middle"
                          fill={isSelected ? "var(--foreground)" : "var(--muted-foreground)"}
                          className="font-dotmatrix text-[9px]"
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
        <div
          key={selectedNode.id}
          data-node={selectedNode.id}
          className="s02-pop-in flex flex-wrap items-center justify-between gap-2.5 rounded-xl bg-muted/45 px-3 py-2.5"
        >
          <div className="flex min-w-0 flex-1 items-start gap-2.5">
            <AgentMark
              name={selectedNode.agent}
              size="sm"
              active={selectedNode.status === "running"}
            />
            <div className="min-w-0">
              <p className="text-xs font-normal text-foreground">
                <span className="font-dotmatrix uppercase text-muted-foreground">
                  {selectedNode.agent} ·{" "}
                </span>
                {selectedNode.label}
              </p>
              {selectedNode.detail ? (
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {selectedNode.detail}
                </p>
              ) : null}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {selectedNode.contextKept ? (
              <span className="rounded bg-card px-2 py-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
                {selectedNode.contextKept}
              </span>
            ) : null}
            <AgentStatusPill
              status={
                selectedNode.status === "done"
                  ? "done"
                  : selectedNode.status === "running"
                    ? "running"
                    : "waiting"
              }
              label={
                selectedNode.duration
                  ? `${selectedNode.status} · ${selectedNode.duration}`
                  : selectedNode.status
              }
            />
          </div>
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { AgentBranches }
export type { AgentBranchLane, AgentBranchNode, AgentBranchStatus }
