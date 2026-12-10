import { Checkbox } from "../checkbox/checkbox"
import { Spinner } from "../spinner/spinner"
import { StatusIndicator } from "../status-indicator/status-indicator"
import { cn } from "@kumi/utils"

import { planStepsVariants, type PlanStepsVariantProps } from "./plan-steps.variants"
import type { PlanStep, PlanStepsProps } from "./plan-steps.types"

const STATE_LABEL: Record<PlanStep["state"], string> = {
  done: "Done",
  running: "Running",
  pending: "Pending",
  blocked: "Blocked",
}

/* Same glyph contract as task-checklist (Checkbox / Spinner / error
   StatusIndicator), arranged on a vertical connector instead of a flat list. */
function StepGlyph({
  step,
  onToggle,
}: {
  step: PlanStep
  onToggle?: (id: string, done: boolean) => void
}) {
  if (step.state === "running") {
    return <Spinner className="size-4 shrink-0" aria-label={`${step.label} running`} />
  }
  if (step.state === "blocked") {
    return (
      <StatusIndicator
        status="error"
        label={`${step.label} blocked`}
        showLabel={false}
        className="flex size-4 shrink-0 items-center justify-center"
      />
    )
  }
  return (
    <Checkbox
      checked={step.state === "done"}
      disabled={!onToggle}
      aria-label={step.label}
      onCheckedChange={(checked) => onToggle?.(step.id, checked === true)}
      className="shrink-0 disabled:cursor-default disabled:opacity-100"
    />
  )
}

/**
 * Vertical step list with a connector spine and a written-out status word per
 * step. No progress bar or plan header — pair with `plan-progress` above it
 * when a headline readout is wanted (see the example).
 */
function PlanSteps({
  title,
  steps,
  onStepToggle,
  variant,
  className,
}: PlanStepsProps & PlanStepsVariantProps) {
  return (
    <section
      data-slot="plan-steps"
      aria-label={title ?? "Plan steps"}
      className={cn(planStepsVariants({ variant }), className)}
    >
      {title ? <p className="text-sm font-normal text-foreground">{title}</p> : null}
      {steps.length > 0 ? (
        <ol className="relative grid gap-3">
          {steps.map((step, index) => (
            <li key={step.id} className="relative flex items-start gap-2.5">
              {index < steps.length - 1 ? (
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-5 left-2 h-[calc(100%-0.5rem)] w-px",
                    step.state === "done" ? "bg-rx-emerald/60" : "bg-border",
                  )}
                />
              ) : null}
              <StepGlyph step={step} onToggle={onStepToggle} />
              <span
                className={cn(
                  "min-w-0 flex-1 text-sm font-normal transition-[color,opacity] duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
                  step.state === "done" || step.state === "pending"
                    ? "text-muted-foreground"
                    : "text-foreground",
                )}
              >
                {step.label}
              </span>
              {step.detail ? (
                <span className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground">
                  {step.detail}
                </span>
              ) : null}
              <span
                className={cn(
                  "shrink-0 font-dotmatrix text-[0.65rem] tracking-wide uppercase",
                  step.state === "done" && "text-rx-emerald",
                  step.state === "running" && "text-rx-sky",
                  step.state === "blocked" && "text-rx-rose",
                  step.state === "pending" && "text-muted-foreground",
                )}
              >
                {STATE_LABEL[step.state]}
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="text-sm font-normal text-muted-foreground">No steps yet.</p>
      )}
    </section>
  )
}

export { PlanSteps }
