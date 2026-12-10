"use client"

import * as React from "react"

import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../drawer/drawer"

import { sheetModalVariants, type SheetModalVariantProps } from "./sheet-modal.variants"
import type { SheetModalProps } from "./sheet-modal.types"

const swipeDirections = {
  bottom: "down",
  top: "up",
  left: "left",
  right: "right",
} as const

/* Half (70dvh) + full (92dvh) snap points for vertical sheets; side drawers
   keep their edge width. */
const snapPointsBySize = {
  sm: [0.7],
  default: [0.7, 0.92],
  lg: [0.92],
} as const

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
  const isVertical = side === "bottom" || side === "top"
  const resolvedSize = size ?? "default"

  const handleOpenChange = (next: boolean) => {
    if (!isControlled) setUncontrolledOpen(next)
    onOpenChange?.(next)
  }

  return (
    <Drawer
      open={isOpen}
      onOpenChange={(next) => handleOpenChange(next)}
      swipeDirection={swipeDirections[side]}
      snapPoints={isVertical ? [...snapPointsBySize[resolvedSize]] : undefined}
      defaultSnapPoint={isVertical ? snapPointsBySize[resolvedSize][0] : undefined}
    >
      {triggerLabel !== null ? (
        <DrawerTrigger render={<Button variant="outline" />}>
          {triggerLabel}
        </DrawerTrigger>
      ) : null}
      <DrawerContent
        data-slot="sheet-modal"
        data-size={resolvedSize}
        aria-modal="true"
        className={cn(
          sheetModalVariants({ size }),
          "data-[swipe-direction=down]:pb-0",
          className
        )}
      >
        {isVertical ? (
          <div
            data-slot="sheet-modal-grabber"
            role="separator"
            aria-label="Drag to resize sheet"
            aria-orientation="horizontal"
            className="mx-auto flex h-11 w-full shrink-0 items-start justify-center pt-1.5"
          >
            <span aria-hidden className="h-1 w-10 rounded-full bg-muted-foreground/35" />
          </div>
        ) : null}
        {showCloseButton ? (
          <DrawerClose
            render={
              <Button
                variant="ghost"
                size="icon-lg"
                className="absolute top-2 right-2 size-11 text-muted-foreground hover:text-foreground"
              />
            }
          >
            <XIcon aria-hidden />
            <span className="sr-only">Close</span>
          </DrawerClose>
        ) : null}
        <DrawerHeader className={cn(isVertical && "pt-0 text-left")}>
          <DrawerTitle className="pr-10">{title}</DrawerTitle>
          {description ? (
            <DrawerDescription>{description}</DrawerDescription>
          ) : null}
          {meta ? (
            <p className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
              {meta}
            </p>
          ) : null}
        </DrawerHeader>
        <div
          data-slot="sheet-modal-body"
          className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4 text-sm font-normal"
        >
          {children}
        </div>
        {footer !== undefined ? (
          <DrawerFooter className="pb-[max(1rem,env(safe-area-inset-bottom))] max-sm:[&_[data-slot=button]]:min-h-11">
            {footer}
          </DrawerFooter>
        ) : (
          <DrawerFooter className="pb-[max(1rem,env(safe-area-inset-bottom))] max-sm:[&_[data-slot=button]]:min-h-11">
            <DrawerClose render={<Button variant="outline" />}>
              Close
            </DrawerClose>
          </DrawerFooter>
        )}
      </DrawerContent>
    </Drawer>
  )
}

export { SheetModal }
