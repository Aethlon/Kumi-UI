"use client"

import { cn } from "@kumi/utils"

import { Spinner } from "../spinner/spinner"
import type { LoadingOverlayProps } from "./loading-overlay.types"
import {
  loadingOverlayVariants,
  type LoadingOverlayVariantProps,
} from "./loading-overlay.variants"

function LoadingOverlay({
  label = "Loading",
  description,
  open = true,
  variant = "default",
  size = "md",
  className,
}: LoadingOverlayProps & LoadingOverlayVariantProps) {
  if (!open) return null

  return (
    <div
      data-slot="loading-overlay"
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={label}
      className={cn(loadingOverlayVariants({ variant, size }), className)}
    >
      <Spinner
        aria-hidden
        className={cn("text-brand", size === "sm" ? "size-5" : "size-6")}
      />
      <p className="text-sm font-normal text-foreground">{label}</p>
      {description ? (
        <p className="max-w-xs text-sm font-normal text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  )
}

export { LoadingOverlay }
