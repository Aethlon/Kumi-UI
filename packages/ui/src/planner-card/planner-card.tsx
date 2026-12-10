import { ArrowRight, ListChecks } from "@phosphor-icons/react"

import { AgentStatusPill, type AgentPillStatus } from "../agent-ui"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import { plannerCardVariants, type PlannerCardVariantProps } from "./planner-card.variants"
import type { PlannerCardProps, PlannerCardStepStatus } from "./planner-card.types"

const DOT_TONE: Record<PlannerCardStepStatus, string> = {
  pending: "bg-muted-foreground/30",
  running: "bg-rx-sky",
  done: "bg-foreground",
  failed: "bg-rx-rose",
  blocked: "bg-rx-amber",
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
          {done}/{steps.length}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2" aria-label="Step progress">
        <span className="flex flex-wrap items-center gap-1" aria-hidden>
          {steps.map((step) => (
            <span
              key={step.id}
              title={`${step.title}: ${step.status}`}
              className={cn("size-2 rounded-[2px]", DOT_TONE[step.status])}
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
            className="shrink-0 gap-1"
          >
            Advance
            <ArrowRight size={12} weight="light" aria-hidden />
          </Button>
        ) : null}
      </div>

      <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
        {steps.length === 0
          ? "NO STEPS YET"
          : nextStep
            ? `NEXT · ${nextStep.title.toUpperCase()}`
            : "ALL STEPS COMPLETE"}
      </p>
    </div>
  )
}

export { PlannerCard }
