"use client"

import * as React from "react"
import { InboxIcon as Tray } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import type { EmptyOverlayProps } from "./empty-overlay.types"
import {
  emptyOverlayVariants,
  type EmptyOverlayVariantProps,
} from "./empty-overlay.variants"

/* Keep the surface mounted through its exit tween so it fades instead of
   vanishing; reduced motion collapses the wait to zero. */
const EXIT_MS = 320

function useExitPresence(open: boolean, exitMs = EXIT_MS) {
  const [mounted, setMounted] = React.useState(open)
  const [state, setState] = React.useState<"open" | "closed">(
    open ? "open" : "closed"
  )

  React.useEffect(() => {
    if (open) {
      setMounted(true)
      setState("open")
      return
    }
    if (!mounted) return
    setState("closed")
    const reduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const timer = window.setTimeout(
      () => setMounted(false),
      reduced ? 0 : exitMs
    )
    return () => window.clearTimeout(timer)
  }, [open, mounted, exitMs])

  return { mounted, state }
}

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
  const { mounted, state } = useExitPresence(open)

  if (!mounted) return null

  return (
    <div
      data-slot="empty-overlay"
      data-state={state}
      className={cn(
        "absolute inset-0 z-30 flex items-center justify-center p-3 sm:p-4",
        variant === "quiet" ? "bg-transparent" : "bg-background/80",
        "data-[state=open]:s02-overlay-in data-[state=closed]:s02-overlay-out",
        className
      )}
    >
      <div
        className={cn(
          emptyOverlayVariants({ variant, size }),
          "max-h-full overflow-y-auto overscroll-contain",
          state === "open" ? "s02-dialog-in" : "s02-dialog-out"
        )}
      >
        <span
          aria-hidden
          className="inline-flex size-11 items-center justify-center rounded-2xl border border-border/35 bg-muted text-muted-foreground"
        >
          <Tray size={20} weight="light" />
        </span>
        <h3 className="text-base font-normal text-foreground">{title}</h3>
        {description ? (
          <p className="text-sm font-normal text-muted-foreground">{description}</p>
        ) : null}
        {actionLabel ? (
          <Button
            size="sm"
            className="mt-1.5 max-sm:min-h-11"
            onClick={onAction}
          >
            {actionLabel}
          </Button>
        ) : null}
      </div>
    </div>
  )
}

export { EmptyOverlay }
