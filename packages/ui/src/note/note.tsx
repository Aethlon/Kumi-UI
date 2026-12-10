import * as React from "react"

import { InfoIcon, XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { noteVariants, type NoteVariantProps } from "./note.variants"
import type { NoteProps } from "./note.types"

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

  if (dismissed) return null

  const glyph = icon === undefined ? <InfoIcon aria-hidden /> : icon

  return (
    <div
      data-slot="note"
      role="note"
      className={cn(noteVariants({ variant, size }), className)}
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
          className="-mt-0.5 shrink-0"
          onClick={() => {
            setDismissed(true)
            onDismiss?.()
          }}
        >
          <XIcon aria-hidden />
        </Button>
      ) : null}
    </div>
  )
}

export { Note }
