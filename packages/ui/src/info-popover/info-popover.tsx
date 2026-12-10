"use client"

import * as React from "react"

import { InfoIcon, XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Popover, PopoverContent, PopoverTrigger } from "../popover/popover"
import type { InfoPopoverProps } from "./info-popover.types"
import {
  infoPopoverVariants,
  type InfoPopoverVariantProps,
} from "./info-popover.variants"

function InfoPopover({
  title,
  description,
  meta,
  actionLabel,
  onAction,
  triggerLabel = "More information",
  dismissLabel = "Dismiss information",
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
}: InfoPopoverProps & InfoPopoverVariantProps) {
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
        <InfoIcon aria-hidden />
      </PopoverTrigger>
      <PopoverContent
        data-slot="info-popover"
        side={side}
        align={align}
        sideOffset={sideOffset}
        className={cn(infoPopoverVariants({ variant, size }), className)}
      >
        <div className="flex items-start gap-2.5">
          <span
            aria-hidden
            className={cn(
              "inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted",
              variant === "tinted" ? "text-rx-cyan" : "text-foreground"
            )}
          >
            <InfoIcon />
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
        {meta || actionLabel ? (
          <div className="flex items-center justify-between gap-3 border-t border-border/35 pt-2.5">
            {meta ? (
              <p className="font-dotmatrix text-[0.6875rem] text-muted-foreground">
                {meta}
              </p>
            ) : (
              <span />
            )}
            {actionLabel ? (
              <Button size="sm" variant="outline" onClick={handleAction}>
                {actionLabel}
              </Button>
            ) : null}
          </div>
        ) : null}
      </PopoverContent>
    </Popover>
  )
}

export { InfoPopover }
