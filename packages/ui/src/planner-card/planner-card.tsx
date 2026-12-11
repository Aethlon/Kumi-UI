import { ArrowRightIcon as ArrowRight, ListChecksIcon as ListChecks } from "@kumi/icons"

import { AgentStatusPill, type AgentPillStatus } from "../agent-ui"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import { plannerCardVariants, type PlannerCardVariantProps } from "./planner-card.variants"
import type { PlannerCardProps, PlannerCardStepStatus } from "./planner-card.types"

const DOT_TONE: Record<PlannerCardStepStatus, string> = {
  pending: "bg-muted-foreground/30",
  running: "bg-rx-sky",
  done: "bg-rx-emerald",
  failed: "bg-rx-rose",
  blocked: "bg-rx-amber",
}

/* Keyed value: remounting on a new reading replays a short eased rise. */
function LiveValue({ value }: { value: string }) {
  return (
    <span
      key={value}
      className="inline-block [animation:s02-item-in_240ms_var(--ease-snappy)_both]"
    >
      {value}
    </span>
  )
}

function PlannerCard({
  title = "Plan",
  steps,
  onAdvanceStep,
  variant,
  size,
  className,
}: PlannerCardProps & PlannerCardVariantProps) {
  const done = steps.filter((s) => s.status === "done").length
  const percent = steps.length > 0 ? Math.round((done / steps.length) * 100) : 0
  const nextStep =
    steps.find((s) => s.status === "running") ??
    steps.find((s) => s.status === "pending" || s.status === "blocked")
  const aggregate: AgentPillStatus = steps.some((s) => s.status === "failed")
    ? "failed"
    : steps.some((s) => s.status === "blocked")
      ? "waiting"
      : steps.some((s) => s.status === "running")
        ? "running"
        : steps.length > 0 && done === steps.length
          ? "done"
          : "idle"

  return (
    <div
      data-slot="planner-card"
      data-status={aggregate}
      aria-label={title}
      className={cn(
        plannerCardVariants({ variant, size }),
        "flex w-full max-w-sm flex-col gap-3 rounded-2xl border border-border/35 bg-card p-3.5 text-card-foreground shadow-[var(--shadow-card)] sm:p-4",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <ListChecks size={15} weight="light" aria-hidden />
          </span>
          <h3 className="truncate text-sm font-normal text-foreground">{title}</h3>
        </div>
        <AgentStatusPill status={aggregate} />
      </div>

      <div className="flex items-center gap-3">
        <Progress
          value={percent}
          aria-label={`${done} of ${steps.length} steps complete`}
          className="min-w-0 flex-1"
        />
        <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          <LiveValue value={`${done}/${steps.length}`} />
        </span>
      </div>

      <div className="flex items-center justify-between gap-2" aria-label="Step progress">
        <span className="s02-list-in flex flex-wrap items-center gap-1" aria-hidden>
          {steps.map((step) => (
            <span
              key={step.id}
              data-status={step.status}
              title={`${step.title}: ${step.status}`}
              className={cn(
                "size-2 rounded-[2px] transition-[background-color,transform,opacity] duration-200 ease-[var(--ease-snappy)]",
                DOT_TONE[step.status],
                step.status === "running" && "motion-safe:scale-125",
              )}
            />
          ))}
        </span>
        <span className="sr-only">
          {steps.map((s) => `${s.title} ${s.status}`).join(", ")}
        </span>
        {onAdvanceStep ? (
          <Button
            type="button"
            size="xs"
            variant="ghost"
            aria-label="Advance next step"
            onClick={onAdvanceStep}
            className="max-sm:min-h-11 shrink-0 gap-1"
          >
            Advance
            <ArrowRight size={12} weight="light" aria-hidden />
          </Button>
        ) : null}
      </div>

      <p
        aria-live="polite"
        className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground"
      >
        {steps.length === 0 ? (
          "NO STEPS YET"
        ) : nextStep ? (
          <LiveValue value={`NEXT · ${nextStep.title.toUpperCase()}`} />
        ) : (
          <LiveValue value="ALL STEPS COMPLETE" />
        )}
      </p>
    </div>
  )
}

export { PlannerCard }
