import * as React from "react"

import { cn } from "@kumi/utils"

import { stepDotsDotVariants, stepDotsVariants, type StepDotsVariantProps } from "./step-dots.variants"
import type { StepDotsProps } from "./step-dots.types"

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function StepDots({
  steps,
  current,
  onStepChange,
  variant,
  size,
  className,
  onKeyDown,
  ...props
}: StepDotsProps & StepDotsVariantProps) {
  if (!steps?.length) return null

  const clampedCurrent = clamp(Math.floor(current) || 0, 0, steps.length - 1)

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    if (event.defaultPrevented || !onStepChange) return
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return
    event.preventDefault()
    const next =
      event.key === "ArrowRight"
        ? Math.min(clampedCurrent + 1, steps.length - 1)
        : Math.max(clampedCurrent - 1, 0)
    if (next !== clampedCurrent) onStepChange(next)
  }

  return (
    <div
      data-slot="step-dots"
      className={cn(stepDotsVariants({ variant, size }), className)}
      onKeyDown={handleKeyDown}
      {...props}
    >
      <div data-slot="step-dots-trail" className="flex items-start">
        {steps.map((step, index) => {
          const isCurrent = index === clampedCurrent
          const isDone = index < clampedCurrent
          const state = isCurrent ? "current" : isDone ? "done" : "upcoming"
          const stateLabel = isCurrent ? "current step" : isDone ? "completed" : "upcoming"
          const tone = isCurrent ? "current" : isDone ? "done" : "upcoming"

          return (
            <React.Fragment key={step.id}>
              <div
                data-slot="step-dots-step"
                data-state={state}
                className="flex shrink-0 flex-col items-center gap-1.5"
              >
                <button
                  type="button"
                  data-slot="step-dots-button"
                  data-state={state}
                  aria-current={isCurrent ? "step" : undefined}
                  aria-label={`${step.label}, ${stateLabel}`}
                  disabled={!onStepChange && !isCurrent}
                  onClick={() => onStepChange?.(index)}
                  className={cn(
                    "flex min-h-11 min-w-11 items-center justify-center rounded-full font-normal transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100 disabled:cursor-default disabled:hover:bg-transparent",
                    onStepChange ? "cursor-pointer" : "cursor-default",
                  )}
                >
                  <span
                    aria-hidden
                    data-slot="step-dots-cluster"
                    className={cn(
                      "flex flex-col items-center justify-center rounded-full p-1.5",
                      size === "sm" ? "gap-[2px]" : "gap-[3px]",
                      isCurrent && "shadow-[0_0_8px_var(--brand)] ring-2 ring-brand/35",
                    )}
                  >
                    {Array.from({ length: 3 }, (_, dotIndex) => (
                      <span
                        key={dotIndex}
                        className={cn(
                          stepDotsDotVariants({ tone, size }),
                          isCurrent &&
                            "motion-safe:animate-[s02-breathe_1.8s_ease-in-out_infinite]",
                        )}
                        style={{
                          animationDelay: isCurrent ? `${dotIndex * 150}ms` : undefined,
                        }}
                      />
                    ))}
                  </span>
                </button>
                <span
                  data-slot="step-dots-label"
                  data-state={state}
                  className={cn(
                    "max-w-28 text-center text-sm leading-tight font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    isCurrent
                      ? "text-foreground"
                      : isDone
                        ? "text-muted-foreground hidden sm:block"
                        : "text-muted-foreground/60 hidden sm:block",
                  )}
                >
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 ? (
                <div
                  aria-hidden
                  data-slot="step-dots-connector"
                  className="flex h-11 min-w-4 flex-1 items-center justify-center gap-1"
                >
                  {Array.from({ length: 6 }, (_, dotIndex) => (
                    <span
                      key={dotIndex}
                      className={cn(
                        "size-1 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                        index < clampedCurrent ? "bg-rx-emerald" : "bg-foreground/15",
                      )}
                    />
                  ))}
                </div>
              ) : null}
            </React.Fragment>
          )
        })}
      </div>
    </div>
  )
}

export { StepDots }
