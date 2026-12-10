"use client"

import * as React from "react"
import { Lightbulb } from "@phosphor-icons/react"
import { Popover as PopoverPrimitive } from "@base-ui/react/popover"

import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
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
    <PopoverPrimitive.Root open={isOpen} onOpenChange={handleOpenChange}>
      <PopoverPrimitive.Trigger
        data-slot="hint-popover-trigger"
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={triggerLabel}
            className="text-muted-foreground hover:text-foreground max-sm:size-11"
          />
        }
      >
        <Lightbulb size={16} weight="light" aria-hidden />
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
            data-slot="hint-popover"
            className={cn(
              "z-50 max-h-[min(28rem,calc(100dvh-1.5rem))] origin-(--transform-origin) overflow-y-auto overscroll-contain outline-hidden data-open:s02-menu-in data-closed:s02-menu-out motion-reduce:animate-none",
              hintPopoverVariants({ variant, size }),
              className
            )}
          >
            <div className="s02-list-in flex flex-col gap-2.5">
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
                  <PopoverPrimitive.Title className="text-sm font-normal text-foreground">
                    {title}
                  </PopoverPrimitive.Title>
                  {description ? (
                    <PopoverPrimitive.Description className="text-sm font-normal text-muted-foreground">
                      {description}
                    </PopoverPrimitive.Description>
                  ) : null}
                </div>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  aria-label={dismissLabel}
                  className="shrink-0 text-muted-foreground hover:text-foreground max-sm:size-11"
                  onClick={() => handleOpenChange(false)}
                >
                  <XIcon aria-hidden />
                </Button>
              </div>
              {children ? <div className="flex flex-col gap-2">{children}</div> : null}
              {actionLabel ? (
                <div className="flex justify-end">
                  <Button size="sm" className="max-sm:h-11" onClick={handleAction}>
                    {actionLabel}
                  </Button>
                </div>
              ) : null}
            </div>
          </PopoverPrimitive.Popup>
        </PopoverPrimitive.Positioner>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  )
}

export { HintPopover }
