import * as React from "react"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import { StepNav } from "../step-nav/step-nav"

import { wizardNavVariants, type WizardNavVariantProps } from "./wizard-nav.variants"
import type { WizardNavProps } from "./wizard-nav.types"

/*
 * WizardNav - StepNav plus a Back/Next footer for linear wizard flows.
 * Owns the current step when uncontrolled; completed steps stay clickable
 * so users can jump back. On the last step the primary action becomes
 * Finish and fires onComplete instead of advancing.
 */

function WizardNav({
  steps,
  current,
  defaultCurrent = 0,
  onCurrentChange,
  onComplete,
  backLabel = "Back",
  nextLabel = "Continue",
  completeLabel = "Finish",
  hideControls = false,
  variant = "default",
  size = "md",
  className,
  children,
  ...props
}: WizardNavProps & WizardNavVariantProps) {
  const [internal, setInternal] = React.useState(defaultCurrent)
  const index = Math.min(
    Math.max(current ?? internal, 0),
    Math.max(steps.length - 1, 0),
  )
  const isLast = index >= steps.length - 1
  const currentStep = steps[index]
  const nextBlocked =
    currentStep?.disabled === true || currentStep?.state === "error" || currentStep?.state === "disabled"

  function go(nextIndex: number) {
    const clamped = Math.min(Math.max(nextIndex, 0), Math.max(steps.length - 1, 0))
    if (clamped === index) return
    if (current === undefined) setInternal(clamped)
    onCurrentChange?.(clamped)
  }

  function handleNext() {
    if (nextBlocked) return
    if (isLast) {
      onComplete?.()
      return
    }
    go(index + 1)
  }

  return (
    <div
      data-slot="wizard-nav"
      data-current={index}
      className={cn(wizardNavVariants({ variant, size }), className)}
      {...props}
    >
      <StepNav
        steps={steps}
        current={index}
        size={size === "sm" ? "sm" : "md"}
        showLabels={variant !== "compact"}
        onStepClick={(stepIndex) => go(stepIndex)}
      />
      {children ? (
        <div key={index} data-slot="wizard-nav-panel" className="s02-list-in min-w-0">
          {children}
        </div>
      ) : null}
      {!hideControls ? (
        <div
          data-slot="wizard-nav-controls"
          className="flex items-center justify-between gap-3 border-t border-border/35 pt-3"
        >
          <Button
            type="button"
            variant="outline"
            size={size === "sm" ? "sm" : "default"}
            disabled={index === 0}
            onClick={() => go(index - 1)}
          >
            {backLabel}
          </Button>
          <span
            aria-live="polite"
            className="font-dotmatrix text-xs text-muted-foreground tabular-nums"
          >
            STEP {String(index + 1).padStart(2, "0")} /{" "}
            {String(Math.max(steps.length, 1)).padStart(2, "0")}
          </span>
          <Button
            type="button"
            size={size === "sm" ? "sm" : "default"}
            disabled={nextBlocked}
            onClick={handleNext}
          >
            {isLast ? completeLabel : nextLabel}
          </Button>
        </div>
      ) : null}
    </div>
  )
}

export { WizardNav }
