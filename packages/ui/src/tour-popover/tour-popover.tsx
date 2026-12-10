"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"

import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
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
    <PopoverPrimitive.Root open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverPrimitive.Trigger
        data-slot="tour-popover-trigger"
        render={
          <Button
            variant="outline"
            size="sm"
            aria-label={children ? triggerLabel : undefined}
            className="max-sm:h-11"
          />
        }
      >
        {children ?? "Take the tour"}
      </PopoverPrimitive.Trigger>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner
          side={side}
          align={align}
          sideOffset={sideOffset}
          collisionPadding={8}
          className="isolate z-50"
        >
          <PopoverPrimitive.Popup
            data-slot="tour-popover"
            className={cn(
              "z-50 max-h-[min(28rem,calc(100dvh-1.5rem))] origin-(--transform-origin) overflow-y-auto overscroll-contain outline-hidden data-open:s02-menu-in data-closed:s02-menu-out motion-reduce:animate-none",
              tourPopoverVariants({ variant, size }),
              className
            )}
          >
            <div className="s02-list-in flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-3">
                <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">
                  Step {current} of {total}
                </p>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label={dismissLabel}
                  className="shrink-0 text-muted-foreground hover:text-foreground max-sm:size-11"
                  onClick={handleSkip}
                >
                  <XIcon aria-hidden />
                </Button>
              </div>
              <div className="flex flex-col gap-1">
                <PopoverPrimitive.Title className="text-sm font-normal text-foreground">
                  {title}
                </PopoverPrimitive.Title>
                {description ? (
                  <PopoverPrimitive.Description className="text-sm font-normal text-muted-foreground">
                    {description}
                  </PopoverPrimitive.Description>
                ) : null}
              </div>
              <div aria-hidden className="flex items-center gap-1.5">
                {Array.from({ length: total }, (_, index) => (
                  <span
                    key={index}
                    className={cn(
                      "h-1.5 rounded-full transition-[width,background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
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
                      className="max-sm:h-11"
                      onClick={onBack}
                    >
                      {backLabel}
                    </Button>
                  ) : (
                    <span />
                  )}
                  {onSkip ? (
                    <Button variant="ghost" size="sm" className="max-sm:h-11" onClick={handleSkip}>
                      {skipLabel}
                    </Button>
                  ) : null}
                </div>
                <Button size="sm" className="max-sm:h-11" onClick={handlePrimary}>
                  {isLast ? doneLabel : nextLabel}
                </Button>
              </div>
            </div>
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { TourPopover }
