import * as React from "react"
import { Pulse } from "@phosphor-icons/react"

import {
  AgentMark,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { cn } from "@kumi/utils"

type SignalState = "idle" | "think" | "tool"

interface AgentTimingSegment {
  at: number
  state: SignalState
  note?: string
}

interface AgentTimingLane {
  id: string
  agent: string
  segments: AgentTimingSegment[]
}

interface AgentTimingHandoff {
  at: number
  from: string
  to: string
  note?: string
}

const LEVEL_Y: Record<SignalState, number> = {
  idle: 32,
  think: 19,
  tool: 7,
}

function stateAt(segments: AgentTimingSegment[], t: number): SignalState {
  const sorted = [...segments].sort((a, b) => a.at - b.at)
  let current: SignalState = "idle"
  for (const s of sorted) {
    if (s.at <= t) current = s.state
  }
  return current
}

function AgentTiming({
  lanes,
  handoffs = [],
  totalDuration = 100,
  title = "Signal timing",
  subtitle,
  showTelemetry = true,
  className,
}: {
  lanes: AgentTimingLane[]
  handoffs?: AgentTimingHandoff[]
  totalDuration?: number
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const [cursor, setCursor] = React.useState<number | null>(null)
  const w = 440
  const rowH = 44
  const labelW = 112
  const svgWidth = labelW + w
  const svgHeight = 24 + lanes.length * rowH

  const laneIndex = new Map(lanes.map((l, i) => [l.id, i]))
  const activeTime = cursor ?? Math.round(totalDuration * 0.6)

  return (
    <AgentSurface
      data-slot="agent-timing"
      aria-label={title}
      className={cn("max-w-2xl", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className="grid size-7 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <Pulse size={15} weight="light" aria-hidden />
          </span>
        }
        title={title}
        subtitle={subtitle}
        right={
          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {cursor !== null ? `T + ${Math.round(cursor)}ms` : `WINDOW ${totalDuration}ms`}
          </span>
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={lanes.map((lane) => ({
            label: lane.agent,
            value: stateAt(lane.segments, activeTime).toUpperCase(),
            detail: cursor !== null ? `@ ${Math.round(cursor)}ms` : "Sample",
          }))}
        />
      ) : null}

      <div className="overflow-x-auto pb-1">
        <div className="min-w-[460px]">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="w-full"
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * svgWidth
              const ratio = (x - labelW) / w
              setCursor(Math.max(0, Math.min(totalDuration, ratio * totalDuration)))
            }}
            onMouseLeave={() => setCursor(null)}
          >
            {/* Top time ruler ticks */}
            {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
              const tx = labelW + frac * w
              return (
                <g key={frac}>
                  <line
                    x1={tx}
                    y1={16}
                    x2={tx}
                    y2={svgHeight}
                    stroke="var(--foreground)"
                    strokeOpacity={0.08}
                    strokeDasharray="2 3"
                  />
                  <text
                    x={tx}
                    y={11}
                    textAnchor={frac === 1 ? "end" : frac === 0 ? "start" : "middle"}
                    fill="var(--muted-foreground)"
                    className="font-dotmatrix text-[8px]"
                  >
                    {Math.round(frac * totalDuration)}ms
                  </text>
                </g>
              )
            })}

            {/* Waveform rows */}
            {lanes.map((lane, idx) => {
              const topY = 24 + idx * rowH
              const sorted = [...lane.segments].sort((a, b) => a.at - b.at)
              const points: string[] = []
              let prevY = topY + LEVEL_Y.idle
              sorted.forEach((seg, sIdx) => {
                const x = labelW + (Math.min(totalDuration, Math.max(0, seg.at)) / totalDuration) * w
                const nextY = topY + LEVEL_Y[seg.state]
                if (sIdx === 0) points.push(`M ${labelW} ${prevY}`)
                points.push(`L ${x} ${prevY} L ${x} ${nextY}`)
                prevY = nextY
              })
              points.push(`L ${labelW + w} ${prevY}`)

              return (
                <g key={lane.id}>
                  <rect
                    x={labelW}
                    y={topY + 2}
                    width={w}
                    height={rowH - 6}
                    rx={6}
                    fill="var(--muted)"
                    fillOpacity={0.35}
                  />
                  <text
                    x={4}
                    y={topY + 24}
                    fill="var(--foreground)"
                    className="font-dotmatrix text-[10px]"
                  >
                    {lane.agent}
                  </text>
                  <path
                    d={points.join(" ")}
                    fill="none"
                    stroke="var(--foreground)"
                    strokeWidth={1.6}
                  />
                </g>
              )
            })}

            {/* Vertical handoff arrows directly linking source lane to target lane */}
            {handoffs.map((h, i) => {
              const fi = laneIndex.get(h.from)
              const ti = laneIndex.get(h.to)
              if (fi === undefined || ti === undefined) return null
              const hx = labelW + (h.at / totalDuration) * w
              const y1 = 24 + fi * rowH + 22
              const y2 = 24 + ti * rowH + 22
              return (
                <g key={i}>
                  <line
                    x1={hx}
                    y1={y1}
                    x2={hx}
                    y2={y2}
                    stroke="var(--foreground)"
                    strokeOpacity={0.65}
                    strokeWidth={1.3}
                    strokeDasharray="3 2"
                  />
                  <circle cx={hx} cy={y1} r={2.5} fill="var(--foreground)" />
                  <circle cx={hx} cy={y2} r={3} fill="var(--card)" stroke="var(--foreground)" strokeWidth={1.5} />
                </g>
              )
            })}

            {cursor !== null ? (
              <line
                x1={labelW + (cursor / totalDuration) * w}
                y1={16}
                x2={labelW + (cursor / totalDuration) * w}
                y2={svgHeight}
                stroke="var(--foreground)"
                strokeOpacity={0.55}
              />
            ) : null}
          </svg>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
        <div className="flex flex-wrap gap-3">
          <span>HIGH · TOOL CALL</span>
          <span>MID · THINK</span>
          <span>LOW · IDLE</span>
        </div>
        <div className="flex items-center gap-1.5">
          {lanes.slice(0, 2).map((l) => (
            <AgentMark key={l.id} name={l.agent} size="sm" />
          ))}
        </div>
      </div>
    </AgentSurface>
  )
}

export { AgentTiming }
export type { AgentTimingHandoff, AgentTimingLane, AgentTimingSegment, SignalState }
