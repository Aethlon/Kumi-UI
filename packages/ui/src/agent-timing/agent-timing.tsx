import * as React from "react"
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
}

const LEVEL_Y: Record<SignalState, number> = {
  idle: 28,
  think: 16,
  tool: 6,
}

function AgentTiming({
  lanes,
  handoffs = [],
  totalDuration = 100,
  title = "Signal timing",
  className,
}: {
  lanes: AgentTimingLane[]
  handoffs?: AgentTimingHandoff[]
  totalDuration?: number
  title?: string
  className?: string
}) {
  const [cursor, setCursor] = React.useState<number | null>(null)
  const w = 440

  return (
    <section
      data-slot="agent-timing"
      aria-label={title}
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {cursor !== null ? `T + ${Math.round(cursor)}ms` : `WINDOW ${totalDuration}ms`}
        </p>
      </div>

      <div className="overflow-x-auto pb-1">
        <div className="min-w-[420px] grid gap-2">
          {lanes.map((lane) => {
            const sorted = [...lane.segments].sort((a, b) => a.at - b.at)
            const points: string[] = []
            let prevY = LEVEL_Y.idle
            sorted.forEach((seg, idx) => {
              const x = (Math.min(totalDuration, Math.max(0, seg.at)) / totalDuration) * w
              const nextY = LEVEL_Y[seg.state]
              if (idx === 0) points.push(`M 0 ${prevY}`)
              points.push(`L ${x} ${prevY} L ${x} ${nextY}`)
              prevY = nextY
            })
            points.push(`L ${w} ${prevY}`)

            return (
              <div key={lane.id} className="grid grid-cols-[6rem_minmax(0,1fr)] items-center gap-3">
                <span className="truncate font-dotmatrix text-xs text-foreground">
                  {lane.agent}
                </span>
                <svg
                  viewBox={`0 0 ${w} 34`}
                  className="h-9 w-full rounded bg-muted/35"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect()
                    const ratio = (e.clientX - rect.left) / Math.max(1, rect.width)
                    setCursor(Math.max(0, Math.min(totalDuration, ratio * totalDuration)))
                  }}
                  onMouseLeave={() => setCursor(null)}
                >
                  <line x1={0} y1={LEVEL_Y.idle} x2={w} y2={LEVEL_Y.idle} stroke="var(--border)" strokeOpacity={0.35} />
                  <path
                    d={points.join(" ")}
                    fill="none"
                    stroke="var(--foreground)"
                    strokeWidth={1.6}
                  />
                  {handoffs
                    .filter((h) => h.from === lane.id || h.to === lane.id)
                    .map((h, i) => {
                      const hx = (h.at / totalDuration) * w
                      return (
                        <line
                          key={i}
                          x1={hx}
                          y1={0}
                          x2={hx}
                          y2={34}
                          stroke="var(--foreground)"
                          strokeOpacity={0.45}
                          strokeDasharray="2 2"
                        />
                      )
                    })}
                  {cursor !== null ? (
                    <line
                      x1={(cursor / totalDuration) * w}
                      y1={0}
                      x2={(cursor / totalDuration) * w}
                      y2={34}
                      stroke="var(--foreground)"
                      strokeOpacity={0.6}
                    />
                  ) : null}
                </svg>
              </div>
            )
          })}
        </div>
      </div>

      <div className="flex flex-wrap gap-4 font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
        <span>HIGH · TOOL CALL</span>
        <span>MID · THINK</span>
        <span>LOW · IDLE</span>
      </div>
    </section>
  )
}

export { AgentTiming }
export type { AgentTimingHandoff, AgentTimingLane, AgentTimingSegment, SignalState }
