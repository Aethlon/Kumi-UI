import * as React from "react"

import { InfoIcon, XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { noteVariants, type NoteVariantProps } from "./note.variants"
import type { NoteProps } from "./note.types"

const EXIT_MS = 320

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  )
}

function Note({
  title,
  icon,
  dismissible = false,
  onDismiss,
  variant,
  size,
  className,
  children,
  ...props
}: NoteProps & NoteVariantProps) {
  const [dismissed, setDismissed] = React.useState(false)
  const [leaving, setLeaving] = React.useState(false)

  // The exit animation owns the unmount: a fallback timer guarantees the note
  // leaves even if animationend never fires (jsdom, interrupted animation).
  React.useEffect(() => {
    if (!leaving) return
    const timer = window.setTimeout(() => setDismissed(true), EXIT_MS)
    return () => window.clearTimeout(timer)
  }, [leaving])

  if (dismissed) return null

  const glyph = icon === undefined ? <InfoIcon aria-hidden /> : icon

  function dismiss() {
    onDismiss?.()
    if (prefersReducedMotion()) {
      setDismissed(true)
      return
    }
    setLeaving(true)
  }

  return (
    <div
      data-slot="note"
      data-state={leaving ? "closed" : "open"}
      role="note"
      onAnimationEnd={(event) => {
        if (leaving && event.target === event.currentTarget) setDismissed(true)
      }}
      className={cn(
        noteVariants({ variant, size }),
        leaving ? "s02-pop-out pointer-events-none" : "s02-pop-in",
        className,
      )}
      {...props}
    >
      {glyph ? (
        <span
          data-slot="note-icon"
          aria-hidden
          className="mt-px shrink-0 text-muted-foreground [&>svg]:size-4"
        >
          {glyph}
        </span>
      ) : null}
      <div data-slot="note-body" className="flex min-w-0 flex-1 flex-col gap-1">
        {title ? (
          <span data-slot="note-title" className="font-normal text-foreground">
            {title}
          </span>
        ) : null}
        {children ? (
          <span data-slot="note-content" className="min-w-0 font-normal">
            {children}
          </span>
        ) : null}
      </div>
      {dismissible ? (
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          aria-label="Dismiss note"
          data-slot="note-dismiss"
          className="-mt-0.5 size-11 shrink-0 sm:size-6"
          onClick={dismiss}
        >
          <XIcon aria-hidden />
        </Button>
      ) : null}
    </div>
  )
}

export { Note }
