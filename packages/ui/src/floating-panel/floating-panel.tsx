"use client"

import * as React from "react"

import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "../popover/popover"

import {
  floatingPanelVariants,
  type FloatingPanelVariantProps,
} from "./floating-panel.variants"
import type { FloatingPanelProps } from "./floating-panel.types"

const cornerPlacement = {
  "bottom-right": { side: "bottom", align: "end" },
  "bottom-left": { side: "bottom", align: "start" },
  "top-right": { side: "top", align: "end" },
  "top-left": { side: "top", align: "start" },
} as const

function FloatingPanel({
  open,
  defaultOpen = false,
  onOpenChange,
  triggerLabel = "Open panel",
  title,
  description,
  meta,
  children,
  footer,
  corner = "bottom-right",
  showCloseButton = true,
  size,
  className,
}: FloatingPanelProps & FloatingPanelVariantProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : uncontrolledOpen
  const placement = cornerPlacement[corner]

  const handleOpenChange = (next: boolean) => {
    if (!isControlled) setUncontrolledOpen(next)
    onOpenChange?.(next)
  }

  return (
    <Popover
      open={isOpen}
      onOpenChange={(next) => handleOpenChange(next)}
    >
      {triggerLabel !== null ? (
        <PopoverTrigger render={<Button variant="outline" />}>
          {triggerLabel}
        </PopoverTrigger>
      ) : null}
      <PopoverContent
        data-slot="floating-panel"
        side={placement.side}
        align={placement.align}
        className={cn(
          "relative max-h-(--available-height) max-w-[calc(100vw-1.5rem)] gap-0 overflow-y-auto overscroll-contain p-0",
          floatingPanelVariants({ size }),
          className
        )}
      >
        <PopoverHeader className="p-4 pb-0">
          <PopoverTitle className="pr-8">{title}</PopoverTitle>
          {description ? (
            <PopoverDescription>{description}</PopoverDescription>
          ) : null}
          {meta ? (
            <p className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
              {meta}
            </p>
          ) : null}
        </PopoverHeader>
        {showCloseButton ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Close panel"
            className="absolute top-2 right-2 after:absolute after:-inset-2 after:content-['']"
            onClick={() => handleOpenChange(false)}
          >
            <XIcon aria-hidden />
          </Button>
        ) : null}
        {children !== undefined ? (
          <div
            data-slot="floating-panel-body"
            className="min-w-0 px-4 pt-3 text-sm font-normal"
          >
            {children}
          </div>
        ) : null}
        {footer !== undefined ? (
          <div
            data-slot="floating-panel-footer"
            className="mt-4 border-t border-border/25 px-4 py-3"
          >
            {footer}
          </div>
        ) : null}
      </PopoverContent>
    </Popover>
  )
}

export { FloatingPanel }
