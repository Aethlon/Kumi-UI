"use client"

import * as React from "react"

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

import { drawerRightVariants, type DrawerRightVariantProps } from "./drawer-right.variants"
import type { DrawerRightProps } from "./drawer-right.types"

function DrawerRight({
  open,
  defaultOpen = false,
  onOpenChange,
  triggerLabel = "Open details",
  title,
  description,
  meta,
  children,
  footer,
  showSwipeHandle = true,
  size,
  className,
}: DrawerRightProps & DrawerRightVariantProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : uncontrolledOpen

  const handleOpenChange = (next: boolean) => {
    if (!isControlled) setUncontrolledOpen(next)
    onOpenChange?.(next)
  }

  return (
    <Drawer
      open={isOpen}
      onOpenChange={(next) => handleOpenChange(next)}
      swipeDirection="right"
      showSwipeHandle={showSwipeHandle}
    >
      {triggerLabel !== null ? (
        <DrawerTrigger render={<Button variant="outline" />}>
          {triggerLabel}
        </DrawerTrigger>
      ) : null}
      <DrawerContent
        data-slot="drawer-right"
        className={cn(drawerRightVariants({ size }), className)}
      >
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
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
          data-slot="drawer-right-body"
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4 text-sm font-normal"
        >
          {children}
        </div>
        {footer !== undefined ? (
          <DrawerFooter>{footer}</DrawerFooter>
        ) : (
          <DrawerFooter>
            <DrawerClose
              render={<Button variant="outline" className="max-sm:min-h-11" />}
            >
              Close
            </DrawerClose>
          </DrawerFooter>
        )}
      </DrawerContent>
    </Drawer>
  )
}

export { DrawerRight }
