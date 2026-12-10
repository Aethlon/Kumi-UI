"use client"

import * as React from "react"

import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Popover, PopoverContent, PopoverTrigger } from "../popover/popover"
import type { TourPopoverProps } from "./tour-popover.types"
import {
  tourPopoverVariants,
  type TourPopoverVariantProps,
} from "./tour-popover.variants"

function TourPopover({
  title,
  description,
  currentStep,
  totalSteps,
  onNext,
  onBack,
  onSkip,
  onDone,
  nextLabel = "Next",
  doneLabel = "Done",
  backLabel = "Back",
  skipLabel = "Skip tour",
  triggerLabel,
  dismissLabel = "Close tour",
  children,
  side = "bottom",
  align = "start",
  sideOffset = 8,
  open,
  defaultOpen = false,
  onOpenChange,
  variant = "default",
  size = "md",
  className,
}: TourPopoverProps & TourPopoverVariantProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const isOpen = open ?? internalOpen

  const total = Math.max(1, totalSteps)
  const current = Math.min(Math.max(1, currentStep), total)
  const isLast = current >= total

  const handleOpenChange = (next: boolean) => {
    if (open === undefined) setInternalOpen(next)
    onOpenChange?.(next)
  }

  const handleSkip = () => {
    onSkip?.()
    handleOpenChange(false)
  }

  const handlePrimary = () => {
    if (isLast) {
      onDone?.()
      handleOpenChange(false)
    } else {
      onNext?.()
    }
  }

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            aria-label={children ? triggerLabel : undefined}
          />
        }
      >
        {children ?? "Take the tour"}
      </PopoverTrigger>
      <PopoverContent
        data-slot="tour-popover"
        side={side}
        align={align}
        sideOffset={sideOffset}
        className={cn(tourPopoverVariants({ variant, size }), className)}
      >
        <div className="flex items-center justify-between gap-3">
          <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">
            Step {current} of {total}
          </p>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={dismissLabel}
            className="shrink-0 text-muted-foreground hover:text-foreground"
            onClick={handleSkip}
          >
            <XIcon aria-hidden />
          </Button>
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-sm font-normal text-foreground">{title}</p>
          {description ? (
            <p className="text-sm font-normal text-muted-foreground">{description}</p>
          ) : null}
        </div>
        <div aria-hidden className="flex items-center gap-1.5">
          {Array.from({ length: total }, (_, index) => (
            <span
              key={index}
              className={cn(
                "h-1.5 rounded-full transition-[width,background-color] duration-200 ease-[var(--ease-snappy)]",
                index + 1 === current
                  ? "w-5 bg-brand"
                  : index + 1 < current
                    ? "w-1.5 bg-brand/50"
                    : "w-1.5 bg-muted-foreground/30"
              )}
            />
          ))}
        </div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            {onBack ? (
              <Button
                variant="ghost"
                size="sm"
                disabled={current <= 1}
                onClick={onBack}
              >
                {backLabel}
              </Button>
            ) : (
              <span />
            )}
            {onSkip ? (
              <Button variant="ghost" size="sm" onClick={handleSkip}>
                {skipLabel}
              </Button>
            ) : null}
          </div>
          <Button size="sm" onClick={handlePrimary}>
            {isLast ? doneLabel : nextLabel}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export { TourPopover }
