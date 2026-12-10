"use client"

import * as React from "react"
import { Dialog as SheetPrimitive } from "@base-ui/react/dialog"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import { XIcon } from "@kumi/icons"

function Sheet({ ...props }: SheetPrimitive.Root.Props) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />
}

function SheetTrigger({ ...props }: SheetPrimitive.Trigger.Props) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />
}

function SheetClose({ ...props }: SheetPrimitive.Close.Props) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />
}

function SheetPortal({ ...props }: SheetPrimitive.Portal.Props) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />
}

function SheetOverlay({ className, ...props }: SheetPrimitive.Backdrop.Props) {
  return (
    <SheetPrimitive.Backdrop
      data-slot="sheet-overlay"
      className={cn(
        "fixed inset-0 isolate z-50 bg-overlay data-open:s02-overlay-in data-open:[animation-timing-function:var(--ease-smooth)] data-closed:s02-overlay-out data-closed:[animation-timing-function:var(--ease-exit)]",
        className
      )}
      {...props}
    />
  )
}

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: SheetPrimitive.Popup.Props & {
  side?: "top" | "right" | "bottom" | "left"
  showCloseButton?: boolean
}) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Popup
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          "fixed z-50 flex max-w-full flex-col gap-4 overflow-y-auto overscroll-contain bg-card bg-clip-padding text-sm text-foreground shadow-[var(--shadow-modal)] outline-none transition-[transform,opacity] duration-[var(--duration-sheet-in)] ease-[var(--ease-smooth)] focus-visible:ring-3 focus-visible:ring-ring/50 data-ending-style:duration-[var(--duration-sheet-out)] data-ending-style:ease-[var(--ease-exit)] data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:max-h-[92dvh] data-[side=bottom]:origin-bottom data-[side=bottom]:rounded-t-2xl data-[side=bottom]:pb-[max(1rem,env(safe-area-inset-bottom))] data-[side=bottom]:data-open:s02-sheet-in data-[side=bottom]:data-closed:s02-sheet-out data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:origin-left data-[side=left]:sm:max-w-sm data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:origin-right data-[side=right]:sm:max-w-sm data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:max-h-[92dvh] data-[side=top]:origin-top data-[side=top]:rounded-b-2xl data-[side=right]:data-starting-style:[transform:translateX(100%)] data-[side=right]:data-ending-style:[transform:translateX(100%)] data-[side=left]:data-starting-style:[transform:translateX(-100%)] data-[side=left]:data-ending-style:[transform:translateX(-100%)] data-[side=top]:data-starting-style:[transform:translateY(-100%)] data-[side=top]:data-ending-style:[transform:translateY(-100%)] data-[side=bottom]:data-starting-style:[transform:translateY(100%)] data-[side=bottom]:data-ending-style:[transform:translateY(100%)]",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <SheetPrimitive.Close
            data-slot="sheet-close"
            render={
              <Button
                variant="ghost"
                className="absolute top-3 right-3 after:absolute after:-inset-2 after:content-[''] hover:[&_svg]:rotate-90 [&_svg]:duration-[var(--duration-micro)] [&_svg]:ease-[var(--ease-snappy)]"
                size="icon-sm"
              />
            }
          >
            <XIcon
            />
            <span className="sr-only">Close</span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Popup>
    </SheetPortal>
  )
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-0.5 p-4", className)}
      {...props}
    />
  )
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4 in-data-[side=bottom]:pb-0", className)}
      {...props}
    />
  )
}

function SheetTitle({ className, ...props }: SheetPrimitive.Title.Props) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn(
        "text-base font-normal tracking-normal text-foreground",
        className
      )}
      {...props}
    />
  )
}

function SheetDescription({
  className,
  ...props
}: SheetPrimitive.Description.Props) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-sm font-normal text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
}
