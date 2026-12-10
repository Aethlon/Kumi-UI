"use client"

import * as React from "react"
import { Lightbulb } from "@phosphor-icons/react"

import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Popover, PopoverContent, PopoverTrigger } from "../popover/popover"
import type { HintPopoverProps } from "./hint-popover.types"
import {
  hintPopoverVariants,
  type HintPopoverVariantProps,
} from "./hint-popover.variants"

function HintPopover({
  title,
  description,
  actionLabel,
  onAction,
  triggerLabel = "Show hint",
  dismissLabel = "Dismiss hint",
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
}: HintPopoverProps & HintPopoverVariantProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const isOpen = open ?? internalOpen

  const handleOpenChange = (next: boolean) => {
    if (open === undefined) setInternalOpen(next)
    onOpenChange?.(next)
  }

  const handleAction = () => {
    onAction?.()
    handleOpenChange(false)
  }

  return (
    <Popover open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={triggerLabel}
            className="text-muted-foreground hover:text-foreground"
          />
        }
      >
        <Lightbulb size={16} weight="light" aria-hidden />
      </PopoverTrigger>
      <PopoverContent
        data-slot="hint-popover"
        side={side}
        align={align}
        sideOffset={sideOffset}
        className={cn(hintPopoverVariants({ variant, size }), className)}
      >
        <div className="flex items-start gap-2.5">
          <span
            aria-hidden
            className={cn(
              "inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted",
              variant === "tinted" ? "text-brand" : "text-foreground"
            )}
          >
            <Lightbulb size={16} weight="light" />
          </span>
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
            aria-label={dismissLabel}
            className="shrink-0 text-muted-foreground hover:text-foreground"
            onClick={() => handleOpenChange(false)}
          >
            <XIcon aria-hidden />
          </Button>
        </div>
        {children ? <div className="flex flex-col gap-2">{children}</div> : null}
        {actionLabel ? (
          <div className="flex justify-end">
            <Button size="sm" onClick={handleAction}>
              {actionLabel}
            </Button>
          </div>
        ) : null}
      </PopoverContent>
    </Popover>
  )
}

export { HintPopover }
