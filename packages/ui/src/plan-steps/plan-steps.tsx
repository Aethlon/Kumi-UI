import { Checkbox } from "../checkbox/checkbox"
import { Spinner } from "../spinner/spinner"
import { StatusIndicator } from "../status-indicator/status-indicator"
import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { planStepsVariants, type PlanStepsVariantProps } from "./plan-steps.variants"
import type { PlanStep, PlanStepsProps } from "./plan-steps.types"

const STATE_LABEL: Record<PlanStep["state"], string> = {
  done: "Done",
  running: "Running",
  pending: "Pending",
  blocked: "Blocked",
}

const STATE_DOT: Record<PlanStep["state"], string> = {
  done: "bg-rx-emerald",
  running: "bg-rx-sky s02-breathe",
  pending: "bg-muted-foreground/50",
  blocked: "bg-rx-rose",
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
    return <Spinner className="relative size-4 shrink-0" aria-label={`${step.label} running`} />
  }
  if (step.state === "blocked") {
    return (
      <StatusIndicator
        status="error"
        label={`${step.label} blocked`}
        showLabel={false}
        className="relative flex size-4 shrink-0 items-center justify-center"
      />
    )
  }
  if (onToggle) {
    // Row-level 44px target; the box keeps its 16px visual weight.
    return (
      <button
        type="button"
        role="checkbox"
        aria-checked={step.state === "done"}
        aria-label={step.label}
        onClick={() => onToggle(step.id, step.state !== "done")}
        className="relative -m-3 grid size-11 shrink-0 place-items-center rounded-lg outline-none transition-transform duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-90 motion-reduce:transition-none motion-reduce:active:scale-100"
      >
        <span
          aria-hidden
          className={cn(
            "flex size-4 items-center justify-center rounded-[4px] border transition-[background-color,border-color,color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            step.state === "done"
              ? "border-foreground bg-foreground text-background"
              : "border-border bg-transparent",
          )}
        >
          {step.state === "done" ? <CheckIcon className="s02-check-pop size-3.5" /> : null}
        </span>
      </button>
    )
  }
  return (
    <Checkbox
      checked={step.state === "done"}
      disabled
      aria-label={step.label}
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
        <ol className="s02-list-in relative grid gap-3">
          {steps.map((step, index) => (
            <li key={step.id} className="relative flex min-h-11 items-start gap-2.5">
              {/* Glyph centers differ by variant: spinner/status/checkbox boxes are 16px at the row corner (center 8px); the -m-3 toggle wrapper centers its box at 10px. +0.75rem crosses the gap-3 row gap. */}
              {index < steps.length - 1 ? (
                <span
                  aria-hidden
                  data-rail
                  className={cn(
                    "absolute h-[calc(100%+0.75rem)] w-px transition-colors duration-300 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    onStepToggle && step.state !== "running" && step.state !== "blocked"
                      ? "top-[10px] left-[9.5px]"
                      : "top-2 left-[7.5px]",
                    step.state === "done" ? "bg-rx-emerald/60" : "bg-border",
                  )}
                />
              ) : null}
              <StepGlyph step={step} onToggle={onStepToggle} />
              <span
                className={cn(
                  "min-w-0 flex-1 text-sm font-normal transition-[color,opacity] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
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
                key={step.state}
                className="s02-pop-in inline-flex shrink-0 items-center gap-1.5 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase [animation-duration:var(--duration-micro)] motion-reduce:animate-none"
              >
                <span aria-hidden className={cn("size-1.5 rounded-full", STATE_DOT[step.state])} />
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
