import * as React from "react"

import { resolveIcon, useIconPack } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { tipVariants, type TipVariantProps } from "./tip.variants"
import type { TipProps } from "./tip.types"

const EXIT_MS = 320

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  )
}

function Tip({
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
}: TipProps & TipVariantProps) {
  const [dismissed, setDismissed] = React.useState(false)
  const [closing, setClosing] = React.useState(false)
  const pack = useIconPack()
  const LightbulbGlyph = resolveIcon("lightbulb", pack)
  const XGlyph = resolveIcon("x", pack)

  // The exit animation owns the unmount: a fallback timer guarantees the tip
  // leaves even if animationend never fires (jsdom, interrupted animation).
  React.useEffect(() => {
    if (!closing) return
    const timer = window.setTimeout(() => setDismissed(true), EXIT_MS)
    return () => window.clearTimeout(timer)
  }, [closing])

  if (dismissed) return null

  const glyph =
    icon === undefined ? (
      <LightbulbGlyph size={16} aria-hidden className="text-brand" />
    ) : (
      icon
    )

  function dismiss() {
    onDismiss?.()
    if (prefersReducedMotion()) {
      setDismissed(true)
      return
    }
    setClosing(true)
  }

  return (
    <div
      data-slot="tip"
      data-state={closing ? "closed" : "open"}
      role="note"
      onAnimationEnd={(event) => {
        if (closing && event.target === event.currentTarget) setDismissed(true)
      }}
      className={cn(
        tipVariants({ variant, size }),
        closing ? "s02-pop-out pointer-events-none" : "s02-pop-in",
        className,
      )}
      {...props}
    >
      {glyph ? (
        <span
          data-slot="tip-icon"
          className="mt-px shrink-0 text-brand [&>svg]:size-4"
        >
          {glyph}
        </span>
      ) : null}
      <div data-slot="tip-body" className="flex min-w-0 flex-1 flex-col gap-1">
        {title ? (
          <span data-slot="tip-title" className="font-normal text-foreground">
            {title}
          </span>
        ) : null}
        {children ? (
          <span data-slot="tip-content" className="min-w-0 font-normal">
            {children}
          </span>
        ) : null}
      </div>
      {action ? (
        <div
          data-slot="tip-action"
          className="flex shrink-0 items-center gap-1.5 max-sm:[&_button]:min-h-11"
        >
          {action}
        </div>
      ) : null}
      {dismissible ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          aria-label="Dismiss tip"
          data-slot="tip-dismiss"
          className="-mt-0.5 shrink-0 max-sm:size-11 active:scale-[0.96] active:bg-accent"
          onClick={dismiss}
        >
          <XGlyph aria-hidden />
        </Button>
      ) : null}
    </div>
  )
}

export { Tip }
