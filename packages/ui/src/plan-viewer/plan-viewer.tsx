import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  CheckIcon as Check,
  ListChecksIcon as ListChecks,
} from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { easeSnappy } from "../motion"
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

/* A value that fades/rises when it changes: remounting on the new value replays
   the eased tween. Reduced motion collapses it via the global motion guard. */
function PlanValue({ value }: { value: React.ReactNode }) {
  return (
    <span
      key={String(value)}
      className="inline-block [animation:s02-item-in_240ms_var(--ease-snappy)_both]"
    >
      {value}
    </span>
  )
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
  const reduceMotion = useReducedMotion()
  const doneCount = steps.filter((s) => s.state === "done").length
  const runningCount = steps.filter((s) => s.state === "running").length
  const remainingCount = Math.max(0, steps.length - doneCount)
  const pct = steps.length > 0 ? Math.round((doneCount / steps.length) * 100) : 0
  const statusKey = approved ? "approved" : runningCount > 0 ? "running" : "waiting"
  const statusLabel = approved
    ? (labels?.approved ?? "Approved")
    : runningCount > 0
      ? "In progress"
      : "Awaiting sign-off"

  return (
    <AgentSurface
      data-slot="plan-viewer"
      data-approval={approved ? "approved" : "pending"}
      aria-label={title}
      className={cn("max-w-lg", className)}
    >
      <AgentSurfaceHeader
        icon={<ListChecks size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <span className="inline-flex items-center gap-2">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={statusKey}
                initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={easeSnappy}
                className="inline-flex"
              >
                <AgentStatusPill
                  status={approved ? "done" : runningCount > 0 ? "running" : "waiting"}
                  label={statusLabel}
                />
              </motion.span>
            </AnimatePresence>
            <span aria-live="polite" className="sr-only">
              {statusLabel}
            </span>
          </span>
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
            { label: "Steps", value: <PlanValue value={`${doneCount}/${steps.length}`} /> },
            { label: "Progress", value: <PlanValue value={`${pct}%`} /> },
            { label: "Remaining", value: <PlanValue value={remainingCount} /> },
            {
              label: "Verdict",
              value: <PlanValue value={approved ? "Signed" : "Pending"} />,
            },
          ]}
        />
      ) : null}

      <Progress value={pct} aria-label={`${pct}% of plan completed`} className="h-1" />

      <ol className="s02-list-in grid gap-1.5">
        {steps.map((step, index) => {
          const state = step.state ?? "pending"
          return (
            <li
              key={`${step.title}-${index}`}
              data-state={state}
              className={cn(
                "flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-xs transition-[background-color,color] duration-200 ease-[var(--ease-snappy)]",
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
                    "grid size-5 shrink-0 place-items-center rounded-md font-dotmatrix text-[0.62rem] transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)]",
                    state === "done"
                      ? "bg-rx-emerald/15 text-rx-emerald ring-1 ring-rx-emerald/25"
                      : state === "running"
                        ? "border border-brand/50 text-brand s02-breathe"
                        : "bg-card text-muted-foreground",
                  )}
                >
                  {state === "done" ? (
                    <Check
                      size={11}
                      weight="bold"
                      className="[animation:s02-check-pop_300ms_var(--ease-snappy)_both]"
                    />
                  ) : (
                    String(index + 1).padStart(2, "0")
                  )}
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
        <div className="flex min-h-8 items-center justify-end gap-2 border-t border-border/25 pt-2.5">
          <AnimatePresence mode="wait" initial={false}>
            {approved ? (
              <motion.div
                key="undo"
                initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={easeSnappy}
              >
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setApproved(false)}
                  className="max-sm:min-h-11 gap-1.5"
                >
                  <ArrowCounterClockwise size={13} weight="light" aria-hidden />
                  {labels?.undo ?? "Undo"}
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="approve"
                initial={reduceMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={easeSnappy}
              >
                <Button
                  size="sm"
                  onClick={() => {
                    setApproved(true)
                    onApprove()
                  }}
                  className="max-sm:min-h-11 gap-1.5"
                >
                  <Check size={13} weight="light" aria-hidden />
                  {labels?.approve ?? "Approve plan"}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { PlanViewer }
export type { PlanStep, PlanViewerLabels }
