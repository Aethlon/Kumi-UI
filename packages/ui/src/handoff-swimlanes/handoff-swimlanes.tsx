import * as React from "react"
import { CheckIcon as Check, FlowArrowIcon as FlowArrow } from "@kumi/icons"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { cn } from "@kumi/utils"

interface SwimlaneStep {
  id: string
  lane: string
  label: string
  col?: number
  kind?: "task" | "approval" | "start" | "end"
  nextIds?: string[]
}

function HandoffSwimlanes({
  lanes,
  steps,
  title = "Handoff swimlanes",
  subtitle,
  showTelemetry = true,
  onApprove,
  className,
}: {
  lanes: string[]
  steps: SwimlaneStep[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  onApprove?: (stepId: string) => void
  className?: string
}) {
  const [approved, setApproved] = React.useState<Record<string, boolean>>({})

  const cols = Math.max(1, ...steps.map((s, idx) => (s.col ?? idx) + 1))
  const labelW = 112
  const colW = 118
  const rowH = 54
  const totalW = labelW + cols * colW
  const totalH = lanes.length * rowH

  const stepPos = new Map<string, { x: number; y: number }>()
  steps.forEach((step, idx) => {
    const laneIdx = lanes.indexOf(step.lane)
    if (laneIdx < 0) return
    stepPos.set(step.id, {
      x: labelW + (step.col ?? idx) * colW + colW / 2,
      y: laneIdx * rowH + rowH / 2,
    })
  })

  const gatesCount = steps.filter((s) => s.kind === "approval").length
  const approvedCount = steps.filter((s) => s.kind === "approval" && approved[s.id]).length

  return (
    <AgentSurface
      data-slot="handoff-swimlanes"
      aria-label={title}
      className={cn("max-w-2xl", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className="grid size-7 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <FlowArrow size={15} weight="light" aria-hidden />
          </span>
        }
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={approvedCount < gatesCount ? "waiting" : "done"}
            label={approvedCount < gatesCount ? "Gate pending" : "Cleared"}
          />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Lanes", value: lanes.length },
            { label: "Handoffs", value: steps.length },
            { label: "Gates approved", value: `${approvedCount}/${gatesCount}` },
          ]}
        />
      ) : null}

      <div className="overflow-x-auto overscroll-contain pb-1">
        <div className="relative" style={{ width: totalW, height: totalH }}>
          {/* Lane rows background + labels */}
          {lanes.map((lane, idx) => (
            <div
              key={lane}
              className="flex items-center border-b border-border/20 px-2 last:border-b-0"
              style={{ height: rowH }}
            >
              <div className="flex w-[100px] items-center gap-2">
                <AgentMark name={lane} solid={idx === 0} size="sm" />
                <span className="truncate font-dotmatrix text-[0.65rem] text-foreground">
                  {lane}
                </span>
              </div>
            </div>
          ))}

          {/* Orthogonal SVG connectors across lanes */}
          <svg
            viewBox={`0 0 ${totalW} ${totalH}`}
            className="pointer-events-none absolute inset-0 size-full"
            aria-hidden
          >
            {steps.flatMap((step) => {
              const p1 = stepPos.get(step.id)
              if (!p1 || !step.nextIds) return []
              return step.nextIds.map((targetId) => {
                const p2 = stepPos.get(targetId)
                if (!p2) return null
                const midX = (p1.x + p2.x) / 2
                const gate = step.kind === "approval"
                const gateCleared = gate && approved[step.id]
                return (
                  <path
                    key={`${step.id}-${targetId}`}
                    d={`M ${p1.x} ${p1.y} L ${midX} ${p1.y} L ${midX} ${p2.y} L ${p2.x} ${p2.y}`}
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity={gate ? 0.85 : 0.35}
                    strokeWidth={1.3}
                    strokeDasharray={gate && !gateCleared ? "3 3" : undefined}
                    className={cn(
                      "transition-[color,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                      gate ? (gateCleared ? "text-rx-emerald" : "text-rx-amber") : "text-foreground",
                    )}
                  />
                )
              })
            })}
          </svg>

          {/* Nodes (rounded cards & diamond approval gates) */}
          {steps.map((step, index) => {
            const pos = stepPos.get(step.id)
            if (!pos) return null
            const revealStyle = { animationDelay: `${Math.min(index * 40, 280)}ms` }
            if (step.kind === "approval") {
              const isOk = Boolean(approved[step.id])
              return (
                <button
                  key={step.id}
                  type="button"
                  data-approved={isOk}
                  aria-pressed={isOk}
                  aria-label={`Approve gate: ${step.label}`}
                  onClick={() => {
                    setApproved((prev) => ({ ...prev, [step.id]: true }))
                    onApprove?.(step.id)
                  }}
                  style={{ left: pos.x - 15, top: pos.y - 15, ...revealStyle }}
                  title={isOk ? `${step.label} · Approved` : `Click to approve ${step.label}`}
                  className={cn(
                    "absolute grid size-[30px] rotate-45 place-items-center rounded-[5px] outline-none transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] before:absolute before:-inset-[7px] before:content-[''] focus-visible:ring-2 focus-visible:ring-ring/60 active:scale-90 motion-safe:animate-[s02-fade-in_300ms_var(--ease-smooth)_both] motion-reduce:animate-none",
                    isOk
                      ? "bg-rx-emerald/15 text-rx-emerald ring-1 ring-rx-emerald/40"
                      : "bg-rx-amber/12 text-rx-amber ring-1 ring-rx-amber/40 hover:bg-rx-amber/20",
                  )}
                >
                  <span className="-rotate-45 font-dotmatrix text-[0.65rem]">
                    {isOk ? (
                      <span key="approved" className="s02-check-pop inline-flex motion-reduce:animate-none">
                        <Check size={12} weight="light" />
                      </span>
                    ) : (
                      "?"
                    )}
                  </span>
                </button>
              )
            }

            return (
              <div
                key={step.id}
                style={{ left: pos.x - 48, top: pos.y - 14, width: 96, ...revealStyle }}
                className="s02-reveal absolute flex h-7 items-center justify-center rounded-md bg-card px-2 font-dotmatrix text-[0.65rem] text-foreground shadow-[var(--shadow-surface)] motion-reduce:animate-none"
              >
                <span className="truncate">{step.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </AgentSurface>
  )
}

export { HandoffSwimlanes }
export type { SwimlaneStep }
