import * as React from "react"

import { CheckIcon, TriangleAlertIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { stepNavVariants, type StepNavVariantProps } from "./step-nav.variants"
import type { StepNavProps, StepNavStep, StepNavStepState } from "./step-nav.types"

/*
 * StepNav - multi-step flow indicator. Completed steps are clickable so
 * users can jump back; upcoming steps stay inert unless they carry an
 * href. The current step carries aria-current="step".
 */

function resolveState(step: StepNavStep, index: number, current: number): StepNavStepState {
  if (step.state) return step.state
  if (step.disabled) return "disabled"
  if (index < current) return "complete"
  if (index === current) return "current"
  return "upcoming"
}

const nodeBase =
  "relative flex shrink-0 items-center justify-center rounded-full border font-dotmatrix text-xs tabular-nums outline-none transition-[background-color,color,border-color,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50"

function StepNav({
  steps,
  current = 0,
  onStepClick,
  showLabels = true,
  orientation = "horizontal",
  size = "md",
  className,
  "aria-label": ariaLabel = "Steps",
  ...props
}: StepNavProps & StepNavVariantProps) {
  const clamped = Math.min(Math.max(current, 0), Math.max(steps.length - 1, 0))
  const nodeSize = size === "sm" ? "size-6" : size === "lg" ? "size-9" : "size-7"
  const vertical = orientation === "vertical"

  return (
    <ol
      data-slot="step-nav"
      aria-label={ariaLabel}
      className={cn(stepNavVariants({ orientation, size }), className)}
      {...props}
    >
      {steps.map((step, index) => {
        const state = resolveState(step, index, clamped)
        const disabled = state === "disabled" || step.disabled === true
        const clickable =
          !disabled &&
          state !== "error" &&
          (step.href !== undefined ||
            (onStepClick !== undefined && (state === "complete" || state === "current")))
        const isLast = index === steps.length - 1

        const nodeClasses = cn(
          nodeBase,
          nodeSize,
          state === "complete" && "border-border/35 bg-muted text-foreground",
          state === "current" &&
            "border-brand/60 bg-card text-foreground shadow-[var(--shadow-surface)]",
          state === "upcoming" && "border-border/35 bg-transparent text-muted-foreground/60",
          state === "error" && "border-border/35 bg-card text-destructive",
          disabled && "opacity-50",
          clickable &&
            cn(
              "cursor-pointer hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground active:scale-[0.92] active:bg-accent motion-reduce:active:scale-100 after:absolute after:rounded-full after:content-['']",
              size === "sm" ? "after:-inset-2.5" : size === "lg" ? "after:-inset-1" : "after:-inset-2",
            ),
        )

        const nodeContent =
          state === "complete" ? (
            <CheckIcon aria-hidden className="size-3.5" />
          ) : state === "error" ? (
            <TriangleAlertIcon aria-hidden className="size-3.5" />
          ) : (
            <span aria-hidden>{String(index + 1).padStart(2, "0")}</span>
          )

        const stateSuffix =
          state === "complete"
            ? ", completed"
            : state === "current"
              ? ", current step"
              : state === "error"
                ? ", needs attention"
                : ""

        const node =
          clickable && step.href !== undefined ? (
            <a
              href={step.href}
              data-slot="step-nav-step"
              data-state={state}
              aria-current={state === "current" ? "step" : undefined}
              aria-label={step.label + stateSuffix}
              className={nodeClasses}
              onClick={() => onStepClick?.(index, step)}
            >
              {nodeContent}
            </a>
          ) : clickable ? (
            <button
              type="button"
              data-slot="step-nav-step"
              data-state={state}
              aria-current={state === "current" ? "step" : undefined}
              aria-label={step.label + stateSuffix}
              className={nodeClasses}
              onClick={() => onStepClick?.(index, step)}
            >
              {nodeContent}
            </button>
          ) : (
            <span
              data-slot="step-nav-step"
              data-state={state}
              aria-current={state === "current" ? "step" : undefined}
              aria-label={step.label + stateSuffix}
              role="img"
              className={nodeClasses}
            >
              {nodeContent}
            </span>
          )

        // Vertical: no end margins so the rail touches this node and the next (min-h-2 keeps the separation).
        // Horizontal: mt equals the node center for the size (sm size-6 -> mt-3, md size-7 -> mt-3.5, lg size-9 -> mt-[18px]).
        const connector = !isLast ? (
          <span
            aria-hidden
            data-rail
            className={cn(
              vertical ? "min-h-2 w-px flex-1" : "mx-2 h-px min-w-3 flex-1",
              !vertical && (size === "sm" ? "mt-3" : size === "lg" ? "mt-[18px]" : "mt-3.5"),
              "transition-colors duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              state === "complete" ? "bg-brand/70" : "bg-border/35",
            )}
          />
        ) : null

        const label = showLabels ? (
          <span className="flex min-w-0 flex-col">
            <span
              data-slot="step-nav-label"
              className={cn(
                "truncate font-normal transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                state === "current" || state === "complete"
                  ? "text-foreground"
                  : state === "error"
                    ? "text-destructive"
                    : "text-muted-foreground/60",
                disabled && "opacity-60",
              )}
            >
              {step.label}
            </span>
            {step.description ? (
              <span
                data-slot="step-nav-description"
                className="truncate text-xs font-normal text-muted-foreground"
              >
                {step.description}
              </span>
            ) : null}
          </span>
        ) : null

        return (
          <li
            key={step.id}
            data-slot="step-nav-item"
            className={cn(
              vertical ? "flex w-full flex-row items-start gap-3" : "flex min-w-0 items-start",
              !vertical && index === 0 && "shrink-0",
              !vertical && !isLast && "flex-1",
            )}
          >
            <span
              className={cn(
                "flex shrink-0 flex-col items-center",
                vertical && "self-stretch",
              )}
            >
              {node}
              {vertical ? connector : null}
            </span>
            {vertical ? (
              <span className="flex min-w-0 flex-1 flex-row items-start">
                <span className="pt-1">
                  {label}
                </span>
              </span>
            ) : (
              <span className="flex min-w-0 items-start">
                {showLabels ? <span className="pt-1">{label}</span> : null}
              </span>
            )}
            {vertical ? null : connector}
          </li>
        )
      })}
    </ol>
  )
}

export { StepNav }
