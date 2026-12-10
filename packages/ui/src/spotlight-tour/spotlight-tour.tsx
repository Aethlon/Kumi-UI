"use client"

import * as React from "react"

import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import type { SpotlightTourProps } from "./spotlight-tour.types"
import {
  spotlightTourVariants,
  type SpotlightTourVariantProps,
} from "./spotlight-tour.variants"

function SpotlightTour({
  steps,
  step,
  defaultStep = 0,
  onStepChange,
  open,
  defaultOpen = true,
  onOpenChange,
  onComplete,
  onSkip,
  variant = "default",
  size = "md",
  className,
}: SpotlightTourProps & SpotlightTourVariantProps) {
  const titleId = React.useId()
  const [internalStep, setInternalStep] = React.useState(defaultStep)
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const isOpen = open ?? internalOpen

  const total = steps.length
  const current = Math.min(Math.max(0, step ?? internalStep), Math.max(0, total - 1))
  const active = steps[current]
  const isLast = current >= total - 1

  const goToStep = (next: number) => {
    const clamped = Math.min(Math.max(0, next), Math.max(0, total - 1))
    if (step === undefined) setInternalStep(clamped)
    onStepChange?.(clamped)
  }

  const close = React.useCallback(
    (complete: boolean) => {
      if (open === undefined) setInternalOpen(false)
      onOpenChange?.(false)
      if (complete) {
        onComplete?.()
      } else {
        onSkip?.()
      }
    },
    [open, onOpenChange, onComplete, onSkip]
  )

  React.useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isOpen, close])

  if (!isOpen || !active) return null

  return (
    <div
      data-slot="spotlight-tour"
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
      className={cn(
        "s02-overlay-in absolute inset-0 z-40 flex items-end justify-center bg-overlay/70 p-3 sm:items-center sm:p-4",
        className
      )}
    >
      <div className={cn(spotlightTourVariants({ variant, size }))}>
        <div className="flex items-center justify-between gap-3">
          <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">
            Step {String(current + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
            {active.targetLabel ? ` · ${active.targetLabel}` : ""}
          </p>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Dismiss tour"
            className="shrink-0 text-muted-foreground hover:text-foreground"
            onClick={() => close(false)}
          >
            <XIcon aria-hidden />
          </Button>
        </div>
        <div className="mt-2 flex flex-col gap-1">
          <p id={titleId} className="text-base font-normal text-foreground">
            {active.title}
          </p>
          {active.description ? (
            <p className="text-sm font-normal text-muted-foreground">
              {active.description}
            </p>
          ) : null}
        </div>
        <div className="mt-3.5 flex items-center gap-1" role="group" aria-label="Tour steps">
          {steps.map((tourStep, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to step ${index + 1}: ${typeof tourStep.title === "string" ? tourStep.title : `step ${index + 1}`}`}
              aria-current={index === current ? "step" : undefined}
              onClick={() => goToStep(index)}
              className="flex size-6 items-center justify-center rounded-full outline-none transition-transform duration-150 ease-[var(--ease-snappy)] hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <span
                aria-hidden
                className={cn(
                  "h-1.5 rounded-full transition-[width,background-color] duration-200 ease-[var(--ease-snappy)]",
                  index === current
                    ? "w-5 bg-brand"
                    : index < current
                      ? "w-1.5 bg-brand/50"
                      : "w-1.5 bg-muted-foreground/30"
                )}
              />
            </button>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between gap-2 border-t border-border/35 pt-3">
          <Button variant="ghost" size="sm" onClick={() => close(false)}>
            Skip tour
          </Button>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={current <= 0}
              onClick={() => goToStep(current - 1)}
            >
              Back
            </Button>
            <Button size="sm" onClick={() => (isLast ? close(true) : goToStep(current + 1))}>
              {isLast ? "Done" : "Next"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export { SpotlightTour }
