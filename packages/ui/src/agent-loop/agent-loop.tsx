import * as React from "react"
import { ArrowsClockwise, FileCode } from "@phosphor-icons/react"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface AgentLoopStage {
  id: string
  label: string
  agent: string
  status: "done" | "running" | "pending"
  duration?: string
  note?: string
}

interface AgentLoopArc {
  from: string
  to: string
  count: number
  reason: string
}

function AgentLoop({
  stages,
  loops = [],
  artifacts = [],
  title = "Execution loop",
  subtitle,
  showTelemetry = true,
  className,
}: {
  stages: AgentLoopStage[]
  loops?: AgentLoopArc[]
  artifacts?: string[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const [selectedStage, setSelectedStage] = React.useState<string | null>(
    () => stages.find((s) => s.status === "running")?.id ?? stages[0]?.id ?? null,
  )
  const [hoveredArc, setHoveredArc] = React.useState<number | null>(null)
  const [iteration, setIteration] = React.useState(() =>
    Math.max(1, loops.reduce((sum, l) => sum + l.count, 1)),
  )

  const colWidth = 116
  const gap = 12
  const totalWidth = Math.max(460, stages.length * (colWidth + gap) - gap)
  const indexOf = (id: string) => stages.findIndex((s) => s.id === id)
  const centerOf = (idx: number) => idx * (colWidth + gap) + colWidth / 2
  const activeStage = stages.find((s) => s.id === selectedStage)
  const totalRetries = loops.reduce((sum, l) => sum + l.count, 0)
  const rawArcFocus = hoveredArc !== null ? loops[hoveredArc] : null

  return (
    <AgentSurface
      data-slot="agent-loop"
      aria-label={title}
      className={cn("max-w-2xl", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className="grid size-7 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <ArrowsClockwise size={15} weight="light" aria-hidden />
          </span>
        }
        title={title}
        subtitle={subtitle}
        right={
          <div className="flex items-center gap-1.5">
            <AgentStatusPill
              status={stages.some((s) => s.status === "running") ? "running" : "done"}
              label={`Iter 0${iteration}`}
            />
            <Button
              size="xs"
              variant="secondary"
              onClick={() => setIteration((v) => v + 1)}
            >
              Simulate loop
            </Button>
          </div>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Stages", value: `${stages.filter((s) => s.status === "done").length}/${stages.length}` },
            { label: "Loopbacks", value: totalRetries },
            { label: "Iteration", value: `#0${iteration}` },
          ]}
        />
      ) : null}

      <div className="overflow-x-auto pb-1">
        <div style={{ minWidth: totalWidth }}>
          <ol className="flex items-stretch gap-3">
            {stages.map((stage, idx) => {
              const selected = stage.id === selectedStage
              const running = stage.status === "running"
              const arcEndpoint =
                rawArcFocus?.from === stage.id || rawArcFocus?.to === stage.id
              return (
                <li key={stage.id} style={{ width: colWidth }} className="shrink-0">
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSelectedStage(stage.id)}
                    className={cn(
                      "flex h-full w-full flex-col gap-2 rounded-xl p-2.5 text-left transition-all duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                      selected || arcEndpoint
                        ? "bg-muted/80 shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_32%,transparent)]"
                        : "bg-muted/35 hover:bg-muted/55",
                      stage.status === "pending" && "opacity-60",
                    )}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <AgentMark name={stage.agent} size="sm" active={running} />
                      <span className="font-dotmatrix text-[0.6rem] text-muted-foreground tabular-nums">
                        {stage.duration ?? `0${idx + 1}`}
                      </span>
                    </div>
                    <div>
                      <p className="truncate text-xs font-normal text-foreground">
                        {stage.label}
                      </p>
                      <p className="truncate font-dotmatrix text-[0.6rem] text-muted-foreground uppercase">
                        {stage.agent}
                      </p>
                    </div>
                  </button>
                </li>
              )
            })}
          </ol>

          {loops.length > 0 ? (
            <svg viewBox={`0 0 ${totalWidth} 76`} className="mt-1 w-full">
              {loops.map((loop, idx) => {
                const fromIdx = indexOf(loop.from)
                const toIdx = indexOf(loop.to)
                if (fromIdx < 0 || toIdx < 0) return null
                const x1 = centerOf(fromIdx)
                const x2 = centerOf(toIdx)
                const depth = 26 + idx * 24
                const mx = (x1 + x2) / 2
                const isHover = hoveredArc === idx
                return (
                  <g
                    key={`${loop.from}-${loop.to}-${idx}`}
                    onMouseEnter={() => setHoveredArc(idx)}
                    onMouseLeave={() => setHoveredArc(null)}
                    className="cursor-pointer"
                  >
                    <path
                      d={`M ${x1} 4 C ${x1} ${depth + 14}, ${x2} ${depth + 14}, ${x2} 8`}
                      fill="none"
                      stroke="var(--foreground)"
                      strokeOpacity={isHover ? 0.9 : 0.4}
                      strokeWidth={isHover ? 1.8 : 1.3}
                      strokeDasharray="3 3"
                    />
                    <polygon
                      points={`${x2 - 3.5},10 ${x2 + 3.5},10 ${x2},4`}
                      fill="var(--foreground)"
                      fillOpacity={isHover ? 0.9 : 0.5}
                    />
                    <rect
                      x={mx - 58}
                      y={depth - 9}
                      width={116}
                      height={18}
                      rx={5}
                      fill={isHover ? "var(--foreground)" : "var(--card)"}
                      stroke="var(--border)"
                    />
                    <text
                      x={mx}
                      y={depth + 3}
                      textAnchor="middle"
                      fill={isHover ? "var(--background)" : "var(--foreground)"}
                      className="font-dotmatrix text-[8.5px]"
                    >
                      {loop.reason} · ×{loop.count}
                    </text>
                  </g>
                )
              })}
            </svg>
          ) : null}
        </div>
      </div>

      {activeStage ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-muted/40 px-3 py-2 text-xs">
          <div className="min-w-0 flex-1">
            <span className="text-foreground">{activeStage.label}</span>
            {activeStage.note ? (
              <span className="text-muted-foreground"> — {activeStage.note}</span>
            ) : null}
          </div>
          <AgentStatusPill
            status={activeStage.status === "done" ? "done" : activeStage.status === "running" ? "running" : "idle"}
          />
        </div>
      ) : null}

      {artifacts.length > 0 ? (
        <div className="flex flex-wrap items-center gap-1.5 border-t border-border/25 pt-2.5">
          <span className="text-micro mr-1">Artifacts</span>
          {artifacts.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1 rounded bg-muted/55 px-2 py-0.5 font-dotmatrix text-[0.65rem] text-foreground"
            >
              <FileCode size={11} weight="light" className="text-muted-foreground" aria-hidden />
              {item}
            </span>
          ))}
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { AgentLoop }
export type { AgentLoopArc, AgentLoopStage }
