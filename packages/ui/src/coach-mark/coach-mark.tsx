"use client"

import * as React from "react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"

import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import type { CoachMarkProps } from "./coach-mark.types"
import {
  coachMarkVariants,
  type CoachMarkVariantProps,
} from "./coach-mark.variants"

const ARROW_CLASSES: Record<NonNullable<CoachMarkProps["placement"]>, string> = {
  top: "-top-[7px] left-8 rotate-45 border-t border-l",
  bottom: "-bottom-[7px] left-8 rotate-45 border-r border-b",
  left: "top-8 -left-[7px] rotate-45 border-b border-l",
  right: "top-8 -right-[7px] rotate-45 border-t border-r",
}

/* The notch names where the target sits; the popup opens on the opposite side. */
const POPUP_SIDE: Record<NonNullable<CoachMarkProps["placement"]>, "top" | "bottom" | "left" | "right"> = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left",
}

function CoachMark({
  title,
  description,
  index,
  actionLabel,
  onAction,
  dismissLabel,
  closeLabel = "Dismiss",
  onDismiss,
  placement = "top",
  children,
  open,
  defaultOpen = true,
  variant = "default",
  size = "md",
  className,
}: CoachMarkProps & CoachMarkVariantProps) {
  const anchorRef = React.useRef<HTMLSpanElement>(null)
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const isOpen = open ?? internalOpen

  const handleOpenChange = (next: boolean) => {
    if (next) return
    if (open === undefined) setInternalOpen(false)
    onDismiss?.()
  }

  return (
    <PopoverPrimitive.Root open={isOpen} onOpenChange={handleOpenChange} modal={false}>
      {/* Zero-size anchor keeps the caller's placement point without a trigger. */}
      <span ref={anchorRef} aria-hidden className="pointer-events-none size-0" />
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Positioner
          anchor={anchorRef}
          side={POPUP_SIDE[placement]}
          align="start"
          sideOffset={8}
          className="isolate z-50"
        >
          <PopoverPrimitive.Popup
            data-slot="coach-mark"
            initialFocus={false}
            finalFocus={false}
            className={cn(
              coachMarkVariants({ variant, size }),
              "origin-[var(--transform-origin)]",
              className
            )}
          >
            <span
              aria-hidden
              className={cn(
                "absolute size-3.5 border-border/35 bg-card",
                ARROW_CLASSES[placement]
              )}
            />
            <div className="s02-list-in relative flex flex-col gap-2.5">
              <div className="flex items-start gap-2.5">
                {index ? (
                  <span className="mt-0.5 inline-flex shrink-0 items-center rounded-md border border-border/35 bg-muted px-1.5 py-0.5 font-dotmatrix text-[0.625rem] text-brand">
                    {index}
                  </span>
                ) : null}
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <p className="text-sm font-normal text-foreground">{title}</p>
                  {description ? (
                    <p className="text-sm font-normal text-muted-foreground">
                      {description}
                    </p>
                  ) : null}
                </div>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label={closeLabel}
                  className="-my-2 size-11 shrink-0 text-muted-foreground hover:text-foreground"
                  onClick={() => handleOpenChange(false)}
                >
                  <XIcon aria-hidden />
                </Button>
              </div>
              {children ? <div className="flex flex-col gap-2">{children}</div> : null}
              {actionLabel || dismissLabel ? (
                <div className="flex items-center justify-between gap-2">
                  {dismissLabel ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="min-h-11"
                      onClick={() => handleOpenChange(false)}
                    >
                      {dismissLabel}
                    </Button>
                  ) : (
                    <span />
                  )}
                  {actionLabel ? (
                    <Button size="sm" className="min-h-11" onClick={onAction}>
                      {actionLabel}
                    </Button>
                  ) : null}
                </div>
              ) : null}
            </div>
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { CoachMark }
