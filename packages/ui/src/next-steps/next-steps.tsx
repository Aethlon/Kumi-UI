import * as React from "react"
import { ListChecksIcon as ListChecks } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Checkbox } from "../checkbox/checkbox"
import { Progress, ProgressIndicator, ProgressTrack } from "../progress/progress"
import { nextStepsVariants, type NextStepsVariantProps } from "./next-steps.variants"
import type { NextStepsProps } from "./next-steps.types"

function NextSteps({
  steps,
  title = "Next steps",
  subtitle,
  emptyLabel = "No next steps yet.",
  completedIds,
  defaultCompletedIds,
  showProgress = true,
  onToggle,
  variant,
  className,
  ...props
}: NextStepsProps & NextStepsVariantProps) {
  const [internalCompleted, setInternalCompleted] = React.useState<string[]>(
    defaultCompletedIds ?? [],
  )

  const currentCompleted = completedIds ?? internalCompleted
  const doneCount = steps.filter((step) => currentCompleted.includes(step.id)).length
  const percent = steps.length === 0 ? 0 : Math.round((doneCount / steps.length) * 100)

  function toggle(stepId: string, completed: boolean) {
    const step = steps.find((candidate) => candidate.id === stepId)
    if (!step) return
    const next = completed
      ? Array.from(
          new Set([
            ...steps
              .filter((candidate) => currentCompleted.includes(candidate.id))
              .map((candidate) => candidate.id),
            step.id,
          ]),
        )
      : currentCompleted.filter((id) => id !== step.id)
    if (completedIds === undefined) setInternalCompleted(next)
    onToggle?.(step, completed, next)
  }

  return (
    <div
      data-slot="next-steps"
      className={cn(
        nextStepsVariants({ variant }),
        "flex flex-col gap-3 p-4",
        className,
      )}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-base font-semibold text-foreground">
            <ListChecks
              size={16}
              weight="light"
              aria-hidden
              className="shrink-0 text-muted-foreground"
            />
            <span className="min-w-0">{title}</span>
          </p>
          {subtitle ? (
            <p className="mt-1 text-sm font-normal text-muted-foreground">{subtitle}</p>
          ) : null}
        </div>
        <p
          aria-live="polite"
          className="shrink-0 font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
        >
          {doneCount} of {steps.length} done
        </p>
      </div>

      {showProgress && steps.length > 0 ? (
        <Progress
          value={percent}
          aria-label={`${doneCount} of ${steps.length} steps complete`}
          className="gap-0"
        >
          <ProgressTrack className="h-1.5">
            <ProgressIndicator
              className={cn(
                "bg-brand motion-reduce:transition-none",
                percent === 100 && "bg-rx-emerald",
              )}
            />
          </ProgressTrack>
        </Progress>
      ) : null}

      {steps.length === 0 ? (
        <p className="rounded-lg bg-muted/35 px-3 py-4 text-sm font-normal text-muted-foreground">
          {emptyLabel}
        </p>
      ) : (
        <ol className="s02-list-in grid gap-1.5">
          {steps.map((step, index) => {
            const isDone = currentCompleted.includes(step.id)
            return (
              <li
                key={step.id}
                data-slot="next-steps-item"
                data-completed={isDone || undefined}
                className={cn(
                  "flex min-w-0 items-start gap-3 rounded-lg px-2.5 py-2.5 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  isDone ? "bg-muted/25" : "bg-muted/40",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full border font-dotmatrix text-xs transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    isDone
                      ? "border-border/35 bg-rx-emerald/15 text-rx-emerald"
                      : "border-border/35 bg-card text-muted-foreground",
                  )}
                >
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "text-sm font-normal break-words",
                      isDone
                        ? "text-muted-foreground line-through decoration-muted-foreground/50"
                        : "text-foreground",
                    )}
                  >
                    {step.label}
                  </p>
                  {step.detail ? (
                    <p className="mt-0.5 text-sm font-normal break-words text-muted-foreground">
                      {step.detail}
                    </p>
                  ) : null}
                  {step.meta ? (
                    <p className="mt-1 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
                      {step.meta}
                    </p>
                  ) : null}
                </div>
                <Checkbox
                  checked={isDone}
                  aria-label={`Mark step complete: ${step.label}`}
                  onCheckedChange={(checked) => toggle(step.id, checked === true)}
                  className="mt-1 shrink-0"
                />
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )
}

export { NextSteps }
