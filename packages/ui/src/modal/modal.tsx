"use client"

import * as React from "react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../dialog/dialog"

import { modalVariants, type ModalVariantProps } from "./modal.variants"
import type { ModalProps } from "./modal.types"

function Modal({
  open,
  defaultOpen = false,
  onOpenChange,
  triggerLabel = "Open modal",
  title,
  description,
  meta,
  children,
  footer,
  showCloseButton = true,
  size,
  className,
}: ModalProps & ModalVariantProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : uncontrolledOpen

  const handleOpenChange = (next: boolean) => {
    if (!isControlled) setUncontrolledOpen(next)
    onOpenChange?.(next)
  }

  return (
    <Dialog open={isOpen} onOpenChange={(next) => handleOpenChange(next)}>
      {triggerLabel !== null ? (
        <DialogTrigger render={<Button variant="outline" />}>
          {triggerLabel}
        </DialogTrigger>
      ) : null}
      <DialogContent
        data-slot="modal"
        showCloseButton={showCloseButton}
        className={cn(modalVariants({ size }), className)}
      >
        <DialogHeader>
          <DialogTitle className="pr-8">{title}</DialogTitle>
          {description ? (
            <DialogDescription>{description}</DialogDescription>
          ) : null}
          {meta ? (
            <p className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
              {meta}
            </p>
          ) : null}
        </DialogHeader>
        {children !== undefined ? (
          <div data-slot="modal-body" className="min-w-0 text-sm font-normal">
            {children}
          </div>
        ) : null}
        {footer !== undefined ? <DialogFooter>{footer}</DialogFooter> : null}
      </DialogContent>
    </Dialog>
  )
}

export { Modal }
