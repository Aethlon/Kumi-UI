import * as React from "react"
import { CheckIcon as Check, PencilSimpleIcon as PencilSimple, XIcon as X } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Textarea } from "../textarea/textarea"
import type { EditLastMessageProps } from "./edit-last-message.types"
import {
  editLastMessageVariants,
  type EditLastMessageVariantProps,
} from "./edit-last-message.variants"

function EditLastMessage({
  message,
  defaultMessage = "",
  onSave,
  onCancel,
  edited = false,
  label = "Last message",
  disabled,
  className,
  variant,
  size,
}: EditLastMessageProps & EditLastMessageVariantProps) {
  const [internal, setInternal] = React.useState(defaultMessage)
  const [editing, setEditing] = React.useState(false)
  const [wasEdited, setWasEdited] = React.useState(edited)
  const [draft, setDraft] = React.useState("")
  const fieldId = React.useId().replace(/:/g, "")
  const text = message ?? internal

  function startEdit() {
    setDraft(text)
    setEditing(true)
  }

  function save() {
    const clean = draft.trim()
    if (!clean) return
    if (message === undefined) setInternal(clean)
    setWasEdited(true)
    setEditing(false)
    onSave?.(clean)
  }

  function cancel() {
    setEditing(false)
    setDraft(text)
    onCancel?.()
  }

  if (editing) {
    return (
      <div
        data-slot="edit-last-message"
        data-state="editing"
        className={cn(editLastMessageVariants({ variant, size }), "s02-reveal", className)}
      >
        <label htmlFor={`edit-last-${fieldId}`} className="font-normal text-muted-foreground">
          {label}
        </label>
        <Textarea
          id={`edit-last-${fieldId}`}
          value={draft}
          autoFocus
          rows={2}
          disabled={disabled}
          aria-label={`Edit ${label.toLowerCase()}`}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault()
              save()
            }
            if (event.key === "Escape") {
              event.preventDefault()
              cancel()
            }
          }}
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-dotmatrix text-xs text-muted-foreground">Enter save · Esc cancel</span>
          <div className="flex items-center gap-1.5">
            <Button type="button" size="sm" variant="ghost" disabled={disabled} onClick={cancel} className="min-h-11 sm:min-h-7">
              <X size={14} weight="light" aria-hidden data-icon="inline-start" />
              Cancel
            </Button>
            <Button type="button" size="sm" disabled={disabled || !draft.trim()} onClick={save} className="min-h-11 sm:min-h-7">
              <Check size={14} weight="light" aria-hidden data-icon="inline-start" />
              Save
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      data-slot="edit-last-message"
      data-state="display"
      className={cn(editLastMessageVariants({ variant, size }), className)}
    >
      <div className="flex min-w-0 items-start gap-2">
        <p key={text} className="s02-reveal min-w-0 flex-1 font-normal break-words text-foreground">
          {text}
        </p>
        {wasEdited ? (
          <Badge variant="outline" className="s02-reveal inline-flex shrink-0 items-center gap-1 font-dotmatrix">
            <span aria-hidden className="size-1.5 rounded-full bg-rx-amber" />
            edited
          </Badge>
        ) : null}
        <Button
          type="button"
          size="icon-sm"
          variant="ghost"
          disabled={disabled}
          aria-label="Edit last message"
          onClick={startEdit}
          className="min-h-11 min-w-11 sm:min-h-7 sm:min-w-7"
        >
          <PencilSimple size={15} weight="light" aria-hidden />
        </Button>
      </div>
    </div>
  )
}

export { EditLastMessage }
