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

import { sheetModalVariants, type SheetModalVariantProps } from "./sheet-modal.variants"
import type { SheetModalProps } from "./sheet-modal.types"

function SheetModal({
  open,
  defaultOpen = false,
  onOpenChange,
  triggerLabel = "Open sheet",
  title,
  description,
  meta,
  children,
  footer,
  side = "bottom",
  showCloseButton = true,
  size,
  className,
}: SheetModalProps & SheetModalVariantProps) {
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
        <SheetTrigger render={<Button variant="outline" />}>
          {triggerLabel}
        </SheetTrigger>
      ) : null}
      <SheetContent
        data-slot="sheet-modal"
        side={side}
        showCloseButton={showCloseButton}
        className={cn(sheetModalVariants({ size }), className)}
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
          data-slot="sheet-modal-body"
          className="min-h-0 flex-1 overflow-y-auto px-4 text-sm font-normal"
        >
          {children}
        </div>
        {footer !== undefined ? (
          <SheetFooter>{footer}</SheetFooter>
        ) : (
          <SheetFooter>
            <SheetClose render={<Button variant="outline" />}>
              Close
            </SheetClose>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  )
}

export { SheetModal }
