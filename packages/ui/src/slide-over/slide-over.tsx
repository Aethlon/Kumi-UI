"use client"

import * as React from "react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../sheet/sheet"

import { slideOverVariants, type SlideOverVariantProps } from "./slide-over.variants"
import type { SlideOverProps } from "./slide-over.types"

function SlideOver({
  open,
  defaultOpen = false,
  onOpenChange,
  triggerLabel = "Open details",
  title,
  description,
  meta,
  children,
  footer,
  side = "right",
  showCloseButton = true,
  size,
  className,
}: SlideOverProps & SlideOverVariantProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : uncontrolledOpen

  const handleOpenChange = (next: boolean) => {
    if (!isControlled) setUncontrolledOpen(next)
    onOpenChange?.(next)
  }

  return (
    <Sheet
      open={isOpen}
      onOpenChange={(next) => handleOpenChange(next)}
    >
      {triggerLabel !== null ? (
        <SheetTrigger render={<Button variant="outline" className="max-sm:min-h-11" />}>
          {triggerLabel}
        </SheetTrigger>
      ) : null}
      <SheetContent
        data-slot="slide-over"
        side={side}
        showCloseButton={showCloseButton}
        className={cn(slideOverVariants({ size }), className)}
      >
        <SheetHeader>
          <SheetTitle className="pr-8">{title}</SheetTitle>
          {description ? (
            <SheetDescription>{description}</SheetDescription>
          ) : null}
          {meta ? (
            <p className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
              {meta}
            </p>
          ) : null}
        </SheetHeader>
        <div
          data-slot="slide-over-body"
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 text-sm font-normal"
        >
          {children}
        </div>
        {footer !== undefined ? (
          <SheetFooter>{footer}</SheetFooter>
        ) : (
          <SheetFooter>
            <SheetClose render={<Button variant="outline" className="max-sm:min-h-11" />}>
              Close
            </SheetClose>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}

export { SlideOver }
