import * as React from "react"
import { cn } from "@kumi/utils"

interface AgentLoopStage {
  id: string
  label: string
  agent: string
  status: "done" | "running" | "pending"
  duration?: string
}

interface AgentLoopArc {
  from: string
  to: string
  count: number
  reason?: string
}

function AgentLoop({
  stages,
  loops = [],
  title = "Execution loop",
  className,
}: {
  stages: AgentLoopStage[]
  loops?: AgentLoopArc[]
  title?: string
  className?: string
}) {
  const [selectedStage, setSelectedStage] = React.useState<string | null>(
    () => stages.find((s) => s.status === "running")?.id ?? stages[0]?.id ?? null,
  )

  const colWidth = 108
  const gap = 14
  const totalWidth = Math.max(360, stages.length * (colWidth + gap) - gap)
  const indexOf = (id: string) => stages.findIndex((s) => s.id === id)
  const centerOf = (idx: number) => idx * (colWidth + gap) + colWidth / 2
  const activeStage = stages.find((s) => s.id === selectedStage)
  const totalRetries = loops.reduce((sum, l) => sum + l.count, 0)

  return (
    <section
      data-slot="agent-loop"
      aria-label={title}
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {stages.length} STAGES · {totalRetries} LOOPBACKS
        </span>
      </div>

      <div className="overflow-x-auto pb-1">
        <div style={{ minWidth: totalWidth }}>
          <ol className="flex items-stretch gap-3.5">
            {stages.map((stage, idx) => {
              const selected = stage.id === selectedStage
              const running = stage.status === "running"
              return (
                <li key={stage.id} style={{ width: colWidth }} className="shrink-0">
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSelectedStage(stage.id)}
                    className={cn(
                      "flex h-full w-full flex-col gap-1.5 rounded-xl p-2.5 text-left transition-all duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                      selected
                        ? "bg-muted/75 shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_30%,transparent)]"
                        : "bg-muted/35 hover:bg-muted/55",
                      stage.status === "pending" && "opacity-65",
                    )}
                  >
                    <div className="flex items-center justify-between gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
                      <span>0{idx + 1}</span>
                      <span
                        aria-hidden
                        className={cn(
                          "size-1.5 rounded-full",
                          running
                            ? "bg-foreground s02-breathe"
                            : stage.status === "done"
                              ? "bg-foreground/75"
                              : "bg-muted-foreground/40",
                        )}
                      />
                    </div>
                    <p className="truncate text-sm font-normal text-foreground">{stage.label}</p>
                    <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                      {stage.agent}
                    </p>
                  </button>
                </li>
              )
            })}
          </ol>

          {loops.length > 0 ? (
            <svg viewBox={`0 0 ${totalWidth} 56`} className="mt-1 w-full" aria-hidden>
              {loops.map((loop, idx) => {
                const fromIdx = indexOf(loop.from)
                const toIdx = indexOf(loop.to)
                if (fromIdx < 0 || toIdx < 0) return null
                const x1 = centerOf(fromIdx)
                const x2 = centerOf(toIdx)
                const depth = 22 + idx * 14
                const mx = (x1 + x2) / 2
                return (
                  <g key={`${loop.from}-${loop.to}-${idx}`}>
                    <path
                      d={`M ${x1} 4 C ${x1} ${depth + 10}, ${x2} ${depth + 10}, ${x2} 6`}
                      fill="none"
                      stroke="var(--foreground)"
                      strokeOpacity={0.45}
                      strokeWidth={1.3}
                      strokeDasharray="3 3"
                    />
                    <rect
                      x={mx - 14}
                      y={depth - 7}
                      width={28}
                      height={14}
                      rx={4}
                      fill="var(--card)"
                      stroke="var(--border)"
                    />
                    <text
                      x={mx}
                      y={depth + 3}
                      textAnchor="middle"
                      fill="var(--foreground)"
                      className="font-dotmatrix text-[9px]"
                    >
                      ×{loop.count}
                    </text>
                  </g>
                )
              })}
            </svg>
          ) : null}
        </div>
      </div>

      {activeStage ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2 text-xs">
          <span className="text-foreground">
            {activeStage.label} ·{" "}
            <span className="font-dotmatrix text-muted-foreground">{activeStage.agent}</span>
          </span>
          <span className="font-dotmatrix text-muted-foreground uppercase tabular-nums">
            {activeStage.status}
            {activeStage.duration ? ` · ${activeStage.duration}` : ""}
          </span>
        </div>
      ) : null}
    </section>
  )
}

export { AgentLoop }
export type { AgentLoopArc, AgentLoopStage }
