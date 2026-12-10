"use client"

import * as React from "react"

import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../dialog/dialog"

import { wizardDialogVariants, type WizardDialogVariantProps } from "./wizard-dialog.variants"
import type { WizardDialogProps } from "./wizard-dialog.types"

function WizardDialog({
  open,
  defaultOpen = false,
  onOpenChange,
  triggerLabel = "Start wizard",
  title,
  description,
  meta,
  steps,
  startStep = 0,
  cancelLabel = "Cancel",
  backLabel = "Back",
  nextLabel = "Next",
  finishLabel = "Finish",
  onComplete,
  onCancel,
  onStepChange,
  size,
  className,
}: WizardDialogProps & WizardDialogVariantProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : uncontrolledOpen
  const [stepIndex, setStepIndex] = React.useState(startStep)

  React.useEffect(() => {
    if (isOpen) {
      setStepIndex(startStep)
      onStepChange?.(startStep)
    }
    // Reset only when the dialog opens; startStep/onStepChange are
    // intentionally read at open time.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  const handleOpenChange = (next: boolean) => {
    if (!isControlled) setUncontrolledOpen(next)
    onOpenChange?.(next)
  }

  const totalSteps = steps.length
  const clampedIndex =
    totalSteps === 0 ? 0 : Math.min(Math.max(stepIndex, 0), totalSteps - 1)
  const currentStep = steps[clampedIndex]
  const isFirstStep = clampedIndex === 0
  const isLastStep = clampedIndex === totalSteps - 1
  const progress =
    totalSteps === 0 ? 0 : Math.round(((clampedIndex + 1) / totalSteps) * 100)

  const goToStep = (nextIndex: number) => {
    const next = Math.min(Math.max(nextIndex, 0), totalSteps - 1)
    setStepIndex(next)
    onStepChange?.(next)
  }

  return (
    <Dialog open={isOpen} onOpenChange={(next) => handleOpenChange(next)}>
      {triggerLabel !== null ? (
        <DialogTrigger render={<Button variant="outline" />}>
          {triggerLabel}
        </DialogTrigger>
      ) : null}
      <DialogContent
        data-slot="wizard-dialog"
        className={cn(wizardDialogVariants({ size }), className)}
      >
        <DialogHeader>
          <DialogTitle className="pr-8">{title}</DialogTitle>
          {description ? (
            <DialogDescription>{description}</DialogDescription>
          ) : null}
          {meta ? (
            <p className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
              {meta}
            </p>
          ) : null}
        </DialogHeader>

        <div className="grid gap-3" data-slot="wizard-dialog-progress">
          <ol
            className="flex flex-wrap items-center gap-1.5"
            aria-label="Progress"
          >
            {steps.map((step, index) => {
              const isCurrent = index === clampedIndex
              const isDone = index < clampedIndex
              return (
                <li
                  key={step.id}
                  aria-current={isCurrent ? "step" : undefined}
                  data-state={isCurrent ? "current" : isDone ? "done" : "todo"}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-lg border border-border/35 px-2 py-1 font-dotmatrix text-[0.7rem] tracking-wide uppercase transition-colors duration-150 ease-[var(--ease-snappy)]",
                    isCurrent
                      ? "border-border bg-accent text-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {isDone ? (
                    <CheckIcon size={12} aria-hidden />
                  ) : (
                    <span aria-hidden="true">{index + 1}</span>
                  )}
                  {step.label}
                </li>
              )
            })}
          </ol>
          <div className="grid gap-1.5">
            <div
              role="progressbar"
              aria-label="Wizard progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
              className="h-1 overflow-hidden rounded-full bg-muted"
            >
              <div
                data-slot="wizard-dialog-progress-bar"
                className="h-full bg-brand transition-[width] duration-300 ease-[var(--ease-smooth)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p
              data-slot="wizard-dialog-step-count"
              className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase"
            >
              Step {clampedIndex + 1} of {totalSteps}
            </p>
          </div>
        </div>

        {currentStep ? (
          <div data-slot="wizard-dialog-body" className="grid min-w-0 gap-2">
            <p className="text-base font-normal text-foreground">
              {currentStep.label}
            </p>
            {currentStep.description ? (
              <p className="text-sm font-normal text-muted-foreground">
                {currentStep.description}
              </p>
            ) : null}
            <div className="text-sm font-normal">{currentStep.content}</div>
          </div>
        ) : null}

        <DialogFooter>
          <DialogClose
            render={<Button variant="ghost" />}
            onClick={() => onCancel?.()}
          >
            {cancelLabel}
          </DialogClose>
          <Button
            variant="outline"
            disabled={isFirstStep}
            onClick={() => goToStep(clampedIndex - 1)}
          >
            {backLabel}
          </Button>
          {isLastStep ? (
            <Button
              onClick={() => {
                onComplete?.(clampedIndex)
                handleOpenChange(false)
              }}
            >
              {finishLabel}
            </Button>
          ) : (
            <Button onClick={() => goToStep(clampedIndex + 1)}>
              {nextLabel}
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export { WizardDialog }
