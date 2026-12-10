"use client"

import * as React from "react"

import {
  CircleCheckIcon,
  InfoIcon,
  TriangleAlertIcon,
} from "@kumi/icons"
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

import { alertModalVariants, type AlertModalVariantProps } from "./alert-modal.variants"
import type { AlertModalProps } from "./alert-modal.types"

const toneIcons = {
  info: InfoIcon,
  success: CircleCheckIcon,
  warning: TriangleAlertIcon,
  destructive: TriangleAlertIcon,
} as const

function AlertModal({
  open,
  defaultOpen = false,
  onOpenChange,
  triggerLabel = "Show alert",
  title,
  description,
  meta,
  children,
  actionLabel = "Got it",
  onAction,
  onClose,
  tone,
  showCloseButton = true,
}: AlertModalProps & AlertModalVariantProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : uncontrolledOpen

  const handleOpenChange = (next: boolean) => {
    if (!isControlled) setUncontrolledOpen(next)
    if (!next) onClose?.()
    onOpenChange?.(next)
  }

  const resolvedTone = tone ?? "info"
  const ToneIcon = toneIcons[resolvedTone]

  return (
    <Dialog open={isOpen} onOpenChange={(next) => handleOpenChange(next)}>
      {triggerLabel !== null ? (
        <DialogTrigger render={<Button variant="outline" />}>
          {triggerLabel}
        </DialogTrigger>
      ) : null}
      <DialogContent
        data-slot="alert-modal"
        showCloseButton={showCloseButton}
        className="sm:max-w-sm"
      >
        <DialogHeader>
          <span
            data-slot="alert-modal-media"
            className={cn(
              "mb-1 inline-flex size-9 items-center justify-center rounded-lg bg-muted",
              alertModalVariants({ tone })
            )}
          >
            <ToneIcon aria-hidden />
          </span>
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
          <div
            data-slot="alert-modal-body"
            className="min-w-0 text-sm font-normal text-muted-foreground"
          >
            {children}
          </div>
        ) : null}
        <DialogFooter>
          <Button
            variant={resolvedTone === "destructive" ? "destructive" : "default"}
            onClick={() => {
              onAction?.()
              handleOpenChange(false)
            }}
          >
            {actionLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export { AlertModal }
