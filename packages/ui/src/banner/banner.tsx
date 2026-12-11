import * as React from "react"
import type { VariantProps } from "class-variance-authority"

import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { bannerVariants } from "./banner.variants"

function Banner({
  className,
  variant,
  action,
  dismissible = false,
  onDismiss,
  children,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof bannerVariants> & {
    action?: React.ReactNode
    dismissible?: boolean
    onDismiss?: () => void
  }) {
  const [phase, setPhase] = React.useState<"open" | "leaving" | "gone">("open")
  const timerRef = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => {
    if (timerRef.current !== undefined) window.clearTimeout(timerRef.current)
  }, [])

  if (phase === "gone") return null

  const leaving = phase === "leaving"

  function dismiss() {
    onDismiss?.()
    const reduced =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) {
      setPhase("gone")
      return
    }
    setPhase("leaving")
    timerRef.current = window.setTimeout(() => setPhase("gone"), 200)
  }

  return (
    <div
      data-slot="banner"
      data-open={!leaving || undefined}
      data-state={leaving ? "closed" : "open"}
      role="region"
      className={cn(
        bannerVariants({ variant }),
        leaving ? "s02-dialog-out" : "motion-safe:s02-dialog-in",
        className,
      )}
      {...props}
    >
      <div className="min-w-0 flex-1">{children}</div>
      {action}
      {dismissible ? (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={dismiss}
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md p-1 opacity-70 outline-none transition-[background-color,opacity,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent hover:opacity-100 focus-visible:bg-accent focus-visible:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.95] motion-reduce:transition-none"
        >
          <XIcon className="size-4" />
        </button>
      ) : null}
    </div>
  )
}

export { Banner }
