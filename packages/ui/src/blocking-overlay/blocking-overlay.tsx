"use client"

import * as React from "react"
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog"

import { InfoIcon, OctagonXIcon, TriangleAlertIcon, XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import type { BlockingOverlayProps } from "./blocking-overlay.types"
import {
  blockingOverlayVariants,
  type BlockingOverlayVariantProps,
} from "./blocking-overlay.variants"

/*
 * A blocker is a modal alertdialog: Base UI owns the focus trap, focus
 * restore and Escape handling. It stays mounted (and keeps blocking) unless
 * the caller resolves the condition or opts into `dismissible`.
 */
function BlockingOverlay({
  title,
  description,
  actionLabel,
  onAction,
  secondaryLabel,
  onSecondary,
  dismissible = false,
  closeLabel = "Dismiss blocker",
  onDismiss,
  open,
  variant = "default",
  size = "md",
  className,
}: BlockingOverlayProps & BlockingOverlayVariantProps) {
  const [visible, setVisible] = React.useState(true)
  const anchorRef = React.useRef<HTMLDivElement>(null)
  const isControlled = open !== undefined
  const isOpen = open ?? visible

  const handleDismiss = () => {
    if (!isControlled) setVisible(false)
    onDismiss?.()
  }

  const icon =
    variant === "warning" ? (
      <TriangleAlertIcon aria-hidden className="text-rx-amber" />
    ) : variant === "destructive" ? (
      <OctagonXIcon aria-hidden className="text-destructive" />
    ) : (
      <InfoIcon aria-hidden className="text-brand" />
    )

  return (
    <AlertDialogPrimitive.Root
      open={isOpen}
      onOpenChange={(next, details) => {
        if (next) return
        // Only the explicit dismiss affordance can close a blocker. Escape
        // (and any pointer dismissal) is ignored unless `dismissible`.
        if (!dismissible) return
        if (details.reason === "escape-key" || details.reason === "close-press") {
          handleDismiss()
        }
      }}
    >
      {/* Inline anchor keeps the blocker scoped to its relative parent
          instead of portalling to the viewport. */}
      <div
        ref={anchorRef}
        data-slot="blocking-overlay-anchor"
        className="pointer-events-none absolute inset-0 z-50"
      />
      <AlertDialogPrimitive.Portal container={anchorRef}>
        <AlertDialogPrimitive.Backdrop
          data-slot="blocking-overlay-backdrop"
          className="absolute inset-0 bg-background/90 data-open:s02-overlay-in data-closed:s02-overlay-out"
        />
        <AlertDialogPrimitive.Popup
          data-slot="blocking-overlay"
          aria-modal="true"
          className={cn(
            blockingOverlayVariants({ variant, size }),
            "pointer-events-auto absolute inset-0 z-50 m-auto h-fit max-h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] overflow-y-auto overscroll-contain outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-open:s02-dialog-in data-closed:s02-dialog-out",
            className
          )}
        >
        {dismissible ? (
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={closeLabel}
            className="absolute top-3 right-3 text-muted-foreground hover:text-foreground max-sm:size-11"
            onClick={handleDismiss}
          >
            <XIcon aria-hidden />
          </Button>
        ) : null}
        <div className="flex flex-col items-center gap-3">
          <span
            aria-hidden
            className="inline-flex size-11 items-center justify-center rounded-2xl border border-border/35 bg-muted"
          >
            {icon}
          </span>
          <div className="flex flex-col gap-1.5">
            <AlertDialogPrimitive.Title
              data-slot="blocking-overlay-title"
              className="text-base font-normal text-foreground"
            >
              {title}
            </AlertDialogPrimitive.Title>
            {description ? (
              <AlertDialogPrimitive.Description
                data-slot="blocking-overlay-description"
                className="text-sm font-normal text-muted-foreground"
              >
                {description}
              </AlertDialogPrimitive.Description>
            ) : null}
          </div>
          {actionLabel || secondaryLabel ? (
            <div className="mt-1 flex w-full flex-col-reverse gap-2 max-sm:[&_[data-slot=button]]:min-h-11 sm:flex-row sm:justify-center">
              {secondaryLabel ? (
                <Button variant="outline" size="sm" onClick={onSecondary}>
                  {secondaryLabel}
                </Button>
              ) : null}
              {actionLabel ? (
                <Button
                  size="sm"
                  variant={variant === "destructive" ? "destructive" : "default"}
                  onClick={onAction}
                >
                  {actionLabel}
                </Button>
              ) : null}
            </div>
          ) : null}
        </div>
        </AlertDialogPrimitive.Popup>
      </AlertDialogPrimitive.Portal>
    </AlertDialogPrimitive.Root>
  )
}

export { BlockingOverlay }
