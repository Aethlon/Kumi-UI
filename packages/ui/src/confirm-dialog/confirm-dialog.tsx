"use client"

import * as React from "react"

import { TriangleAlertIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../alert-dialog/alert-dialog"

import {
  confirmDialogVariants,
  type ConfirmDialogVariantProps,
} from "./confirm-dialog.variants"
import type { ConfirmDialogProps } from "./confirm-dialog.types"

function ConfirmDialog({
  open,
  defaultOpen = false,
  onOpenChange,
  triggerLabel = "Delete relay",
  title,
  description,
  meta,
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  loading = false,
  tone,
  onConfirm,
  onCancel,
}: ConfirmDialogProps & ConfirmDialogVariantProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)
  const isControlled = open !== undefined
  const isOpen = isControlled ? open : uncontrolledOpen

  const handleOpenChange = (next: boolean) => {
    if (!isControlled) setUncontrolledOpen(next)
    onOpenChange?.(next)
  }

  const handleConfirm = () => {
    onConfirm?.()
    handleOpenChange(false)
  }

  return (
    <AlertDialog
      open={isOpen}
      onOpenChange={(next) => handleOpenChange(next)}
    >
      {triggerLabel !== null ? (
        <AlertDialogTrigger
          render={<Button variant="outline" />}
        >
          {triggerLabel}
        </AlertDialogTrigger>
      ) : null}
      <AlertDialogContent data-slot="confirm-dialog">
        <AlertDialogHeader>
          <AlertDialogMedia className={cn(confirmDialogVariants({ tone }))}>
            <TriangleAlertIcon aria-hidden />
          </AlertDialogMedia>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          {description ? (
            <AlertDialogDescription>{description}</AlertDialogDescription>
          ) : null}
          {meta ? (
            <p className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
              {meta}
            </p>
          ) : null}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => onCancel?.()}>
            {cancelLabel}
          </AlertDialogCancel>
          <AlertDialogAction
            variant={tone === "default" ? "default" : "destructive"}
            disabled={loading}
            onClick={handleConfirm}
          >
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export { ConfirmDialog }
