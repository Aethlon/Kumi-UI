import { ListChecksIcon as ListChecks } from "@kumi/icons"

import { Badge } from "../badge/badge"
import { TaskChecklist } from "../task-checklist/task-checklist"
import { cn } from "@kumi/utils"

import { planViewVariants, type PlanViewVariantProps } from "./plan-view.variants"
import type { PlanViewProps, PlanViewStatus } from "./plan-view.types"

const STATUS_TONE: Record<PlanViewStatus, string> = {
  running: "bg-rx-sky",
  done: "bg-rx-emerald",
  pending: "bg-muted-foreground/50",
  blocked: "bg-rx-amber",
  failed: "bg-rx-rose",
}

/* Hue rides the icon tile and the status dot, never the body text. */
const STATUS_TILE: Record<PlanViewStatus, string> = {
  running: "bg-rx-sky/12 text-rx-sky ring-1 ring-rx-sky/25",
  done: "bg-rx-emerald/12 text-rx-emerald ring-1 ring-rx-emerald/25",
  pending: "border border-border/35 bg-muted/60 text-muted-foreground",
  blocked: "bg-rx-amber/12 text-rx-amber ring-1 ring-rx-amber/25",
  failed: "bg-rx-rose/12 text-rx-rose ring-1 ring-rx-rose/25",
}

const STATUS_LABEL: Record<PlanViewStatus, string> = {
  running: "Running",
  done: "Done",
  pending: "Pending",
  blocked: "Blocked",
  failed: "Failed",
}

/**
 * Full plan surface: titled header with a status pill and telemetry id, an
 * overall progress bar, and the step list (composed from TaskChecklist).
 * Toggle a step via `onStepToggle` to advance the bar — see the example.
 */
function PlanView({
  title = "Execution plan",
  planId,
  subtitle,
  status,
  steps,
  meta,
  onStepToggle,
  variant,
  className,
}: PlanViewProps & PlanViewVariantProps) {
  const done = steps.filter((step) => step.state === "done").length
  const resolvedStatus: PlanViewStatus =
    status ??
    (steps.some((step) => step.state === "blocked")
      ? "blocked"
      : steps.some((step) => step.state === "running")
        ? "running"
        : steps.length > 0 && done === steps.length
          ? "done"
          : "pending")

  return (
    <section
      data-slot="plan-view"
      data-status={resolvedStatus}
      aria-label={title}
      className={cn(
        planViewVariants({ variant }),
        "s02-list-in [&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)] motion-reduce:[&_[data-slot=progress-indicator]]:transition-none",
        className,
      )}
    >
      {/* The title itself is rendered by the embedded TaskChecklist below;
          this row carries the plan icon, subtitle, telemetry id, and status. */}
      <div className="flex items-center gap-2.5">
        <span
          className={cn(
            "grid size-7 shrink-0 place-items-center rounded-lg transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            STATUS_TILE[resolvedStatus],
          )}
        >
          <ListChecks size={15} weight="light" aria-hidden />
        </span>
        <p className="min-w-0 flex-1 truncate text-xs font-normal text-muted-foreground">
          {subtitle ?? planId ?? ""}
        </p>
        {subtitle && planId ? (
          <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {planId}
          </span>
        ) : null}
        <Badge
          key={resolvedStatus}
          variant="outline"
          className="s02-pop-in shrink-0 gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground [animation-duration:var(--duration-micro)] motion-reduce:animate-none"
        >
          <span aria-hidden className={cn("size-1.5 rounded-full", STATUS_TONE[resolvedStatus])} />
          {STATUS_LABEL[resolvedStatus]}
        </Badge>
      </div>

      {/* TaskChecklist renders the title row, count badge, and progress bar. */}
      {steps.length > 0 ? (
        <TaskChecklist
          title={title}
          variant="plain"
          steps={steps.map(({ label, state, detail }) => ({ label, state, detail }))}
          onStepToggle={
            onStepToggle
              ? (index, doneStep) => {
                  const step = steps[index]
                  if (step) onStepToggle(step.id, doneStep)
                }
              : undefined
          }
        />
      ) : (
        <p className="text-sm font-normal text-muted-foreground">No steps yet.</p>
      )}

      {meta ? (
        <p
          key={meta}
          className="s02-pop-in border-t border-border/35 pt-2.5 font-dotmatrix text-xs text-muted-foreground [animation-duration:var(--duration-micro)] motion-reduce:animate-none"
        >
          {meta}
        </p>
      ) : null}
    </section>
  )
}

export { PlanView }
