import * as React from "react"
import { PencilSimpleIcon as PencilSimple } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { editableTextTriggerVariants, editableTextVariants, type EditableTextVariantProps } from "./editable-text.variants"
import type { EditableTextProps } from "./editable-text.types"

function EditableText({
  className,
  inputClassName,
  value: valueProp,
  defaultValue = "",
  placeholder = "Add text",
  multiline = false,
  ariaLabel,
  onSave,
  onChange,
  disabled = false,
  readOnly = false,
  size = "default",
  id: idProp,
  ...props
}: EditableTextProps & EditableTextVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const hintId = id + "-hint"
  const [internalValue, setInternalValue] = React.useState(String(defaultValue))
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState("")
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const refocusRef = React.useRef(false)

  const value = valueProp === undefined ? internalValue : String(valueProp)
  const editLabel = ariaLabel ?? (value ? "Edit text: " + value : "Edit text")

  React.useEffect(() => {
    if (!editing && refocusRef.current) {
      refocusRef.current = false
      triggerRef.current?.focus()
    }
  }, [editing])

  const startEdit = () => {
    if (disabled || readOnly) return
    setDraft(value)
    setEditing(true)
  }

  const save = () => {
    if (!editing) return
    if (valueProp === undefined) setInternalValue(draft)
    onSave?.(draft)
    onChange?.(draft)
    refocusRef.current = true
    setEditing(false)
  }

  const cancel = () => {
    setDraft(value)
    refocusRef.current = true
    setEditing(false)
  }

  return (
    <div
      data-slot="editable-text"
      className={cn(editableTextVariants({ size }), "group", className)}
      onBlur={(event) => {
        if (!editing) return
        const next = event.relatedTarget as Node | null
        if (next && event.currentTarget.contains(next)) return
        save()
      }}
      {...props}
    >
      {editing ? (
        <div data-open={editing || undefined} className="s02-pop-in flex min-w-0 flex-col gap-1.5 motion-reduce:animate-none">
          {multiline ? (
            <textarea
              id={id}
              autoFocus
              rows={3}
              value={draft}
              aria-label={ariaLabel ?? "Edit text"}
              aria-describedby={hintId}
              className={cn(
                "min-h-11 w-full min-w-48 resize-y rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-foreground outline-none transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/40 focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-9",
                inputClassName
              )}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                  event.preventDefault()
                  save()
                } else if (event.key === "Escape") {
                  event.preventDefault()
                  cancel()
                }
              }}
            />
          ) : (
            <Input
              id={id}
              autoFocus
              value={draft}
              aria-label={ariaLabel ?? "Edit text"}
              aria-describedby={hintId}
              className={cn(
                "min-h-11 w-full min-w-48 rounded-lg border border-border/35 bg-card px-3 font-normal shadow-none transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-card focus-visible:bg-card sm:min-h-9",
                inputClassName
              )}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault()
                  save()
                } else if (event.key === "Escape") {
                  event.preventDefault()
                  cancel()
                }
              }}
            />
          )}
          <span id={hintId} className="sr-only">
            {multiline ? "Control Enter to save, Escape to cancel" : "Enter to save, Escape to cancel"}
          </span>
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              size="sm"
              className="min-h-11 sm:min-h-8"
              onMouseDown={(event) => event.preventDefault()}
              onClick={save}
            >
              Save
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="min-h-11 text-muted-foreground hover:text-foreground sm:min-h-8"
              onMouseDown={(event) => event.preventDefault()}
              onClick={cancel}
            >
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <button
          ref={triggerRef}
          id={id}
          type="button"
          data-slot="editable-text-trigger"
          disabled={disabled}
          aria-disabled={readOnly || undefined}
          aria-label={editLabel}
          className={cn(editableTextTriggerVariants({ size }))}
          onClick={startEdit}
        >
          <span className={cn("min-w-0 break-words", !value ? "text-muted-foreground" : null)}>{value || placeholder}</span>
          <PencilSimple
            size={16}
            weight="light"
            aria-hidden
            className="shrink-0 text-muted-foreground opacity-70 transition-opacity duration-200 ease-[var(--ease-snappy)] group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 motion-reduce:transition-none"
          />
        </button>
      )}
    </div>
  )
}

export { EditableText }
