import { ListChecks } from "@phosphor-icons/react"

import { Badge } from "../badge/badge"
import { TaskChecklist } from "../task-checklist/task-checklist"
import { cn } from "@kumi/utils"

import { planViewVariants, type PlanViewVariantProps } from "./plan-view.variants"
import type { PlanViewProps, PlanViewStatus } from "./plan-view.types"

const STATUS_TONE: Record<PlanViewStatus, string> = {
  running: "text-rx-sky",
  done: "text-rx-emerald",
  pending: "text-muted-foreground",
  blocked: "text-rx-amber",
  failed: "text-rx-rose",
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
      aria-label={title}
      className={cn(planViewVariants({ variant }), className)}
    >
      {/* The title itself is rendered by the embedded TaskChecklist below;
          this row carries the plan icon, subtitle, telemetry id, and status. */}
      <div className="flex items-center gap-2.5">
        <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-border/35 bg-muted/60 text-foreground">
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
          variant="outline"
          className={cn("shrink-0 font-dotmatrix text-[0.65rem]", STATUS_TONE[resolvedStatus])}
        >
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
        <p className="border-t border-border/35 pt-2.5 font-dotmatrix text-xs text-muted-foreground">
          {meta}
        </p>
      ) : null}
    </section>
  )
}

export { PlanView }
