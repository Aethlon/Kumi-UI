"use client"

import { Tray } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import type { EmptyOverlayProps } from "./empty-overlay.types"
import {
  emptyOverlayVariants,
  type EmptyOverlayVariantProps,
} from "./empty-overlay.variants"

function EmptyOverlay({
  title,
  description,
  actionLabel,
  onAction,
  open = true,
  variant = "default",
  size = "md",
  className,
}: EmptyOverlayProps & EmptyOverlayVariantProps) {
  if (!open) return null

  return (
    <div
      data-slot="empty-overlay"
      className={cn(
        "absolute inset-0 z-30 flex items-center justify-center p-3 sm:p-4",
        variant === "quiet" ? "bg-transparent" : "bg-background/80",
        className
      )}
    >
      <div className={cn(emptyOverlayVariants({ variant, size }))}>
        <span
          aria-hidden
          className="inline-flex size-11 items-center justify-center rounded-2xl border border-border/35 bg-muted text-muted-foreground"
        >
          <Tray size={20} weight="light" />
        </span>
        <p className="text-base font-normal text-foreground">{title}</p>
        {description ? (
          <p className="text-sm font-normal text-muted-foreground">{description}</p>
        ) : null}
        {actionLabel ? (
          <Button size="sm" className="mt-1.5" onClick={onAction}>
            {actionLabel}
          </Button>
        ) : null}
      </div>
    </div>
  )
}

export { EmptyOverlay }
