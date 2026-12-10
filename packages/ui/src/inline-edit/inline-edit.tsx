import * as React from "react"
import { Check, PencilSimple, X } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { Label } from "../label/label"
import { inlineEditTriggerVariants, inlineEditVariants, type InlineEditVariantProps } from "./inline-edit.variants"
import type { InlineEditProps } from "./inline-edit.types"

function InlineEdit({
  className,
  inputClassName,
  label,
  value: valueProp,
  defaultValue = "",
  placeholder = "Not set",
  onSave,
  onChange,
  disabled = false,
  readOnly = false,
  size = "default",
  id: idProp,
  ...props
}: InlineEditProps & InlineEditVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const [internalValue, setInternalValue] = React.useState(String(defaultValue))
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState("")
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const refocusRef = React.useRef(false)

  const value = valueProp === undefined ? internalValue : String(valueProp)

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
      data-slot="inline-edit"
      className={cn(inlineEditVariants({ size }), "group", className)}
      onBlur={(event) => {
        if (!editing) return
        const next = event.relatedTarget as Node | null
        if (next && event.currentTarget.contains(next)) return
        save()
      }}
      {...props}
    >
      {label ? <Label htmlFor={editing ? id : undefined}>{label}</Label> : null}
      {editing ? (
        <div className="flex w-full min-w-0 items-center gap-1">
          <Input
            id={id}
            autoFocus
            value={draft}
            aria-label={label ? undefined : "Edit value"}
            className={cn(
              "min-h-9 min-w-0 flex-1 rounded-lg border border-border/35 bg-card px-3 font-normal shadow-none hover:bg-card focus-visible:bg-card",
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
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Save"
            className="shrink-0 text-muted-foreground hover:text-foreground"
            onMouseDown={(event) => event.preventDefault()}
            onClick={save}
          >
            <Check size={16} weight="light" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label="Cancel"
            className="shrink-0 text-muted-foreground hover:text-foreground"
            onMouseDown={(event) => event.preventDefault()}
            onClick={cancel}
          >
            <X size={16} weight="light" />
          </Button>
        </div>
      ) : (
        <button
          ref={triggerRef}
          id={id}
          type="button"
          data-slot="inline-edit-trigger"
          disabled={disabled}
          aria-disabled={readOnly || undefined}
          aria-label={label ? label + ": " + (value || placeholder) : "Edit value"}
          className={cn(inlineEditTriggerVariants({ size }))}
          onClick={startEdit}
        >
          <span className={cn("min-w-0 truncate", !value ? "text-muted-foreground" : null)}>{value || placeholder}</span>
          <PencilSimple
            size={16}
            weight="light"
            aria-hidden
            className="shrink-0 text-muted-foreground opacity-0 transition-opacity duration-200 ease-[var(--ease-snappy)] group-hover:opacity-100 focus-visible:opacity-100 motion-reduce:transition-none"
          />
        </button>
      )}
    </div>
  )
}

export { InlineEdit }
