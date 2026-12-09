import * as React from "react"
import { ArrowCounterClockwise, Check, ListChecks } from "@phosphor-icons/react"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

interface PlanStep {
  title: string
  detail?: string
  state?: "done" | "running" | "pending"
}

interface PlanViewerLabels {
  approve?: string
  approved?: string
  undo?: string
  goal?: string
}

function PlanViewer({
  title = "Plan",
  goal,
  steps,
  subtitle,
  showTelemetry = true,
  labels,
  onApprove,
  className,
}: {
  title?: string
  goal?: string
  steps: PlanStep[]
  subtitle?: string
  showTelemetry?: boolean
  labels?: PlanViewerLabels
  onApprove?: () => void
  className?: string
}) {
  const [approved, setApproved] = React.useState(false)
  const doneCount = steps.filter((s) => s.state === "done").length
  const runningCount = steps.filter((s) => s.state === "running").length
  const remainingCount = Math.max(0, steps.length - doneCount)
  const pct = steps.length > 0 ? Math.round((doneCount / steps.length) * 100) : 0

  return (
    <AgentSurface
      data-slot="plan-viewer"
      aria-label={title}
      className={cn("max-w-lg", className)}
    >
      <AgentSurfaceHeader
        icon={<ListChecks size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={approved ? "done" : runningCount > 0 ? "running" : "waiting"}
            label={approved ? (labels?.approved ?? "Approved") : runningCount > 0 ? "In progress" : "Awaiting sign-off"}
          />
        }
      />

      {goal ? (
        <div className="rounded-lg bg-muted/35 px-3 py-2.5">
          <p className="text-micro mb-1">{labels?.goal ?? "Objective"}</p>
          <p className="text-xs leading-relaxed text-foreground">{goal}</p>
        </div>
      ) : null}

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Steps", value: `${doneCount}/${steps.length}` },
            { label: "Progress", value: `${pct}%` },
            { label: "Remaining", value: remainingCount },
            { label: "Verdict", value: approved ? "Signed" : "Pending" },
          ]}
        />
      ) : null}

      <Progress value={pct} aria-label={`${pct}% of plan completed`} className="h-1" />

      <ol className="grid gap-1.5">
        {steps.map((step, index) => {
          const state = step.state ?? "pending"
          return (
            <li
              key={`${step.title}-${index}`}
              className={cn(
                "flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-xs transition-colors",
                state === "running"
                  ? "bg-muted/75 shadow-[var(--shadow-surface)]"
                  : state === "done"
                    ? "bg-muted/25 text-muted-foreground"
                    : "bg-muted/40 text-foreground",
              )}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span
                  aria-hidden
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-md font-dotmatrix text-[0.62rem]",
                    state === "done"
                      ? "bg-foreground text-background"
                      : state === "running"
                        ? "border border-foreground text-foreground s02-breathe"
                        : "bg-card text-muted-foreground",
                  )}
                >
                  {state === "done" ? <Check size={11} weight="bold" /> : String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "min-w-0 truncate text-sm",
                    state === "done" ? "text-muted-foreground" : "text-foreground",
                  )}
                >
                  {step.title}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {step.detail ? (
                  <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {step.detail}
                  </span>
                ) : null}
                <span className="font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
                  {state}
                </span>
              </div>
            </li>
          )
        })}
      </ol>

      {onApprove ? (
        <div className="flex items-center justify-end gap-2 border-t border-border/25 pt-2.5">
          {approved ? (
            <Button size="sm" variant="ghost" onClick={() => setApproved(false)} className="gap-1.5">
              <ArrowCounterClockwise size={13} weight="light" aria-hidden />
              {labels?.undo ?? "Undo"}
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={() => {
                setApproved(true)
                onApprove()
              }}
              className="gap-1.5"
            >
              <Check size={13} weight="light" aria-hidden />
              {labels?.approve ?? "Approve plan"}
            </Button>
          )}
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { PlanViewer }
export type { PlanStep, PlanViewerLabels }
