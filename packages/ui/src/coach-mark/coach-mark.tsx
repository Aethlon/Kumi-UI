"use client"

import * as React from "react"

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
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const isOpen = open ?? internalOpen

  if (!isOpen) return null

  const handleDismiss = () => {
    if (open === undefined) setInternalOpen(false)
    onDismiss?.()
  }

  return (
    <div
      data-slot="coach-mark"
      className={cn(coachMarkVariants({ variant, size }), className)}
    >
      <span
        aria-hidden
        className={cn(
          "absolute size-3.5 border-border/35 bg-card",
          ARROW_CLASSES[placement]
        )}
      />
      <div className="relative flex flex-col gap-2.5">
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
            className="shrink-0 text-muted-foreground hover:text-foreground"
            onClick={handleDismiss}
          >
            <XIcon aria-hidden />
          </Button>
        </div>
        {children ? <div className="flex flex-col gap-2">{children}</div> : null}
        {actionLabel || dismissLabel ? (
          <div className="flex items-center justify-between gap-2">
            {dismissLabel ? (
              <Button variant="ghost" size="sm" onClick={handleDismiss}>
                {dismissLabel}
              </Button>
            ) : (
              <span />
            )}
            {actionLabel ? (
              <Button size="sm" onClick={onAction}>
                {actionLabel}
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  )
}

export { CoachMark }
