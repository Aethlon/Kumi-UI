import * as React from "react"

import { CircleCheckIcon, InfoIcon, OctagonXIcon, TriangleAlertIcon, XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"

import { calloutVariants, type CalloutVariantProps } from "./callout.variants"
import type { CalloutProps } from "./callout.types"

const TONE_ICONS: Record<NonNullable<CalloutVariantProps["variant"]>, React.ReactNode> = {
  default: null,
  info: <InfoIcon aria-hidden />,
  success: <CircleCheckIcon aria-hidden />,
  warning: <TriangleAlertIcon aria-hidden />,
  error: <OctagonXIcon aria-hidden />,
}

const TONE_TEXT: Record<NonNullable<CalloutVariantProps["variant"]>, string> = {
  default: "text-muted-foreground",
  info: "text-rx-sky",
  success: "text-rx-emerald",
  warning: "text-rx-amber",
  error: "text-rx-rose",
}

function Callout({
  title,
  icon,
  action,
  dismissible = false,
  onDismiss,
  variant,
  size,
  className,
  children,
  ...props
}: CalloutProps & CalloutVariantProps) {
  // Two-phase dismissal: the surface stays mounted with data-closed while its
  // exit tween runs, then unmounts. Re-toggling restarts from the current
  // state instead of flashing the final one.
  const [phase, setPhase] = React.useState<"open" | "closing" | "closed">("open")
  const closing = phase === "closing"

  React.useEffect(() => {
    if (!closing) return
    const timer = window.setTimeout(() => setPhase("closed"), 200)
    return () => window.clearTimeout(timer)
  }, [closing])

  if (phase === "closed") return null

  const tone = variant ?? "default"
  const glyph = icon === undefined ? TONE_ICONS[tone] : icon

  return (
    <div
      data-slot="callout"
      data-open={closing ? undefined : ""}
      data-closed={closing ? "" : undefined}
      role="note"
      aria-live="polite"
      className={cn(
        calloutVariants({ variant, size }),
        "data-open:s02-pop-in data-open:[animation-duration:var(--duration-menu)] data-closed:s02-pop-out data-closed:[animation-duration:var(--duration-menu-exit)] motion-reduce:animate-none",
        className,
      )}
      {...props}
    >
      {glyph ? (
        <span
          data-slot="callout-icon"
          aria-hidden
          className={cn("mt-px shrink-0 [&>svg]:size-4", TONE_TEXT[tone])}
        >
          {glyph}
        </span>
      ) : null}
      <div data-slot="callout-body" className="flex min-w-0 flex-1 flex-col gap-1">
        {title ? (
          <span data-slot="callout-title" className="font-normal text-balance text-foreground">
            {title}
          </span>
        ) : null}
        {children ? (
          <div data-slot="callout-content" className="min-w-0 text-balance text-muted-foreground">
            {children}
          </div>
        ) : null}
      </div>
      {action ? (
        <div data-slot="callout-action" className="flex shrink-0 items-center gap-1.5">
          {action}
        </div>
      ) : null}
      {dismissible ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          aria-label="Dismiss callout"
          data-slot="callout-dismiss"
          className="-mt-0.5 shrink-0 active:scale-[0.94] max-sm:size-11"
          onClick={() => {
            setPhase("closing")
            onDismiss?.()
          }}
        >
          <XIcon aria-hidden />
        </Button>
      ) : null}
    </div>
  )
}

export { Callout }
