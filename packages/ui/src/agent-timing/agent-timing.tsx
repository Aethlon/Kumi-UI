import * as React from "react"
import { ActivityIcon as Pulse } from "@kumi/icons"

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

/* Kind hues on indicators only; every hue is paired with a printed label. */
const STATE_HUE: Record<SignalState, string> = {
  idle: "var(--muted-foreground)",
  think: "var(--rx-sky)",
  tool: "var(--rx-violet)",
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
  const safeDuration = Math.max(1, totalDuration)
  const sampleTime = Math.round(safeDuration * 0.6)
  const activeTime = cursor ?? sampleTime
  const scrubStep = Math.max(1, Math.round(safeDuration / 20))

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
          <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {cursor !== null ? `T + ${Math.round(cursor)}ms` : `WINDOW ${safeDuration}ms`}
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

      <div className="overflow-x-auto overscroll-contain pb-1">
        <div className="min-w-[460px]">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            role="slider"
            tabIndex={0}
            aria-label="Scrub signal timing"
            aria-valuemin={0}
            aria-valuemax={safeDuration}
            aria-valuenow={Math.round(activeTime)}
            aria-valuetext={`${Math.round(activeTime)} milliseconds`}
            className="w-full rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            onFocus={() => setCursor((current) => current ?? sampleTime)}
            onBlur={() => setCursor(null)}
            onKeyDown={(event) => {
              const current = cursor ?? sampleTime
              let next: number | null = null
              if (event.key === "ArrowRight" || event.key === "ArrowUp") {
                next = Math.min(safeDuration, current + scrubStep)
              } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
                next = Math.max(0, current - scrubStep)
              } else if (event.key === "Home") {
                next = 0
              } else if (event.key === "End") {
                next = safeDuration
              }
              if (next !== null) {
                event.preventDefault()
                setCursor(next)
              }
            }}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * svgWidth
              const ratio = (x - labelW) / w
              setCursor(Math.max(0, Math.min(safeDuration, ratio * safeDuration)))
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
                    {Math.round(frac * safeDuration)}ms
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
                const x = labelW + (Math.min(safeDuration, Math.max(0, seg.at)) / safeDuration) * w
                const nextY = topY + LEVEL_Y[seg.state]
                if (sIdx === 0) points.push(`M ${labelW} ${prevY}`)
                points.push(`L ${x} ${prevY} L ${x} ${nextY}`)
                prevY = nextY
              })
              points.push(`L ${labelW + w} ${prevY}`)

              const laneState = stateAt(lane.segments, activeTime)
              return (
                <g
                  key={lane.id}
                  className="animate-[s02-fade-in_240ms_var(--ease-snappy)] motion-reduce:animate-none"
                  style={{ animationDelay: `${80 + idx * 60}ms` }}
                >
                  <rect
                    x={labelW}
                    y={topY + 2}
                    width={w}
                    height={rowH - 6}
                    rx={6}
                    fill="var(--muted)"
                    fillOpacity={0.35}
                  />
                  <circle
                    cx={6}
                    cy={topY + 20.5}
                    r={2.5}
                    fill={STATE_HUE[laneState]}
                    className="transition-[fill] duration-200 ease-[var(--ease-snappy)]"
                  />
                  <text
                    x={14}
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
              const hx = labelW + (h.at / safeDuration) * w
              const y1 = 24 + fi * rowH + 22
              const y2 = 24 + ti * rowH + 22
              return (
                <g
                  key={i}
                  className="animate-[s02-fade-in_240ms_var(--ease-snappy)] motion-reduce:animate-none"
                  style={{ animationDelay: `${180 + i * 60}ms` }}
                >
                  <line
                    x1={hx}
                    y1={y1}
                    x2={hx}
                    y2={y2}
                    stroke="var(--brand)"
                    strokeOpacity={0.75}
                    strokeWidth={1.3}
                    strokeDasharray="3 2"
                  />
                  <circle cx={hx} cy={y1} r={2.5} fill="var(--brand)" />
                  <circle cx={hx} cy={y2} r={3} fill="var(--card)" stroke="var(--brand)" strokeWidth={1.5} />
                </g>
              )
            })}

            {cursor !== null ? (
              <line
                x1={labelW + (cursor / safeDuration) * w}
                y1={16}
                x2={labelW + (cursor / safeDuration) * w}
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
          <span className="flex items-center gap-1.5">
            <span aria-hidden className="size-1.5 rounded-full bg-rx-violet" />HIGH · TOOL CALL
          </span>
          <span className="flex items-center gap-1.5">
            <span aria-hidden className="size-1.5 rounded-full bg-rx-sky" />MID · THINK
          </span>
          <span className="flex items-center gap-1.5">
            <span aria-hidden className="size-1.5 rounded-full bg-muted-foreground" />LOW · IDLE
          </span>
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
