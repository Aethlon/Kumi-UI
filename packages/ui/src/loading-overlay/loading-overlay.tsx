"use client"

import * as React from "react"

import { cn } from "@kumi/utils"

import { Spinner } from "../spinner/spinner"
import type { LoadingOverlayProps } from "./loading-overlay.types"
import {
  loadingOverlayVariants,
  type LoadingOverlayVariantProps,
} from "./loading-overlay.variants"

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

function LoadingOverlay({
  label = "Loading",
  description,
  open = true,
  variant = "default",
  size = "md",
  className,
}: LoadingOverlayProps & LoadingOverlayVariantProps) {
  const { mounted, state } = useExitPresence(open)

  if (!mounted) return null

  return (
    <div
      data-slot="loading-overlay"
      data-state={state}
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-atomic="true"
      aria-label={label}
      className={cn(
        loadingOverlayVariants({ variant, size }),
        "data-[state=open]:s02-overlay-in data-[state=closed]:s02-overlay-out",
        className
      )}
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
