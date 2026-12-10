"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"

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
  const descriptionId = React.useId()
  const [internalStep, setInternalStep] = React.useState(defaultStep)
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const suppressSkipRef = React.useRef(false)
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
      suppressSkipRef.current = true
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

  const handleOpenChange = (next: boolean) => {
    if (next) return
    if (suppressSkipRef.current) {
      suppressSkipRef.current = false
      return
    }
    if (open === undefined) setInternalOpen(false)
    onOpenChange?.(false)
    onSkip?.()
  }

  if (total === 0) return null

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={handleOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Backdrop
          data-slot="spotlight-tour"
          className={cn(
            "fixed inset-0 z-40 bg-overlay/70 data-open:s02-overlay-in data-closed:s02-overlay-out motion-reduce:animate-none",
            className
          )}
        />
        <DialogPrimitive.Popup
          data-slot="spotlight-tour-panel"
          aria-labelledby={titleId}
          aria-describedby={active?.description ? descriptionId : undefined}
          className="fixed inset-x-0 bottom-0 z-50 flex w-full justify-center p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] outline-none data-open:s02-menu-in data-closed:s02-menu-out data-open:[animation-timing-function:var(--ease-spring)] data-closed:[animation-timing-function:var(--ease-exit)] motion-reduce:animate-none sm:inset-0 sm:items-center sm:p-4"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault()
              if (!isLast) goToStep(current + 1)
            }
            if (event.key === "ArrowLeft") {
              event.preventDefault()
              if (current > 0) goToStep(current - 1)
            }
          }}
        >
          {active ? (
            <div className={cn(spotlightTourVariants({ variant, size }))}>
              <div className="flex items-center justify-between gap-3">
                <p
                  aria-live="polite"
                  aria-atomic="true"
                  className="font-dotmatrix text-[0.6875rem] text-muted-foreground"
                >
                  Step {String(current + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                  {active.targetLabel ? ` · ${active.targetLabel}` : ""}
                </p>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Dismiss tour"
                  className="-my-2 size-11 shrink-0 text-muted-foreground hover:text-foreground"
                  onClick={() => close(false)}
                >
                  <XIcon aria-hidden />
                </Button>
              </div>
              <div key={current} className="s02-list-in mt-2 flex flex-col gap-1">
                <p id={titleId} className="text-base font-normal text-foreground">
                  {active.title}
                </p>
                {active.description ? (
                  <p id={descriptionId} className="text-sm font-normal text-muted-foreground">
                    {active.description}
                  </p>
                ) : null}
              </div>
              <div className="mt-3.5 flex flex-wrap items-center gap-1" role="group" aria-label="Tour steps">
                {steps.map((tourStep, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Go to step ${index + 1}: ${typeof tourStep.title === "string" ? tourStep.title : `step ${index + 1}`}`}
                    aria-current={index === current ? "step" : undefined}
                    onClick={() => goToStep(index)}
                    className="flex size-11 items-center justify-center rounded-full outline-none transition-transform duration-150 ease-[var(--ease-snappy)] hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "h-1.5 rounded-full transition-[width,background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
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
                <Button variant="ghost" size="sm" className="min-h-11" onClick={() => close(false)}>
                  Skip tour
                </Button>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="min-h-11"
                    disabled={current <= 0}
                    onClick={() => goToStep(current - 1)}
                  >
                    Back
                  </Button>
                  <Button
                    size="sm"
                    className="min-h-11"
                    onClick={() => (isLast ? close(true) : goToStep(current + 1))}
                  >
                    {isLast ? "Done" : "Next"}
                  </Button>
                </div>
              </div>
            </div>
          ) : null}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export { SpotlightTour }
