"use client"

import * as React from "react"

import { InfoIcon, OctagonXIcon, TriangleAlertIcon, XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import type { BlockingOverlayProps } from "./blocking-overlay.types"
import {
  blockingOverlayVariants,
  type BlockingOverlayVariantProps,
} from "./blocking-overlay.variants"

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
  const titleId = React.useId()
  const descriptionId = React.useId()
  const [visible, setVisible] = React.useState(true)
  const isOpen = open ?? visible

  if (!isOpen) return null

  const handleDismiss = () => {
    if (open === undefined) setVisible(false)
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
    <div
      data-slot="blocking-overlay"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      className="s02-overlay-in absolute inset-0 z-50 flex items-center justify-center bg-background/90 p-3 sm:p-4"
    >
      <div className={cn(blockingOverlayVariants({ variant, size }), className)}>
        {dismissible ? (
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={closeLabel}
            className="absolute top-3 right-3 text-muted-foreground hover:text-foreground"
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
            <p id={titleId} className="text-base font-normal text-foreground">
              {title}
            </p>
            {description ? (
              <p
                id={descriptionId}
                className="text-sm font-normal text-muted-foreground"
              >
                {description}
              </p>
            ) : null}
          </div>
          {actionLabel || secondaryLabel ? (
            <div className="mt-1 flex flex-col-reverse gap-2 sm:flex-row sm:justify-center">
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
      </div>
    </div>
  )
}

export { BlockingOverlay }
