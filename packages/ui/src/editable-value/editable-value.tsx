import * as React from "react"
import { PencilSimpleIcon as PencilSimple } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { editableValueTriggerVariants, editableValueVariants, type EditableValueVariantProps } from "./editable-value.variants"
import type { EditableValueProps } from "./editable-value.types"

function defaultFormat(raw: string, type: "number" | "text"): string {
  if (type !== "number" || raw.trim() === "") return raw
  const parsed = Number(raw.replace(/,/g, ""))
  if (Number.isNaN(parsed)) return raw
  return parsed.toLocaleString("en-US", { maximumFractionDigits: 4 })
}

function EditableValue({
  className,
  inputClassName,
  value: valueProp,
  defaultValue = "",
  format,
  prefix,
  suffix,
  type = "number",
  placeholder = "—",
  ariaLabel,
  align = "left",
  onSave,
  onChange,
  disabled = false,
  readOnly = false,
  size = "default",
  id: idProp,
  ...props
}: EditableValueProps & EditableValueVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const errorId = id + "-error"
  const [internalValue, setInternalValue] = React.useState(String(defaultValue))
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState("")
  const [validationError, setValidationError] = React.useState<string | undefined>(undefined)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const refocusRef = React.useRef(false)

  const rawValue = valueProp === undefined ? internalValue : String(valueProp)
  const displayValue = format ? format(rawValue) : defaultFormat(rawValue, type)
  const editLabel = ariaLabel ?? (rawValue ? "Edit value: " + displayValue : "Edit value")

  React.useEffect(() => {
    if (!editing && refocusRef.current) {
      refocusRef.current = false
      triggerRef.current?.focus()
    }
  }, [editing])

  const startEdit = () => {
    if (disabled || readOnly) return
    setDraft(rawValue)
    setValidationError(undefined)
    setEditing(true)
  }

  const save = () => {
    if (!editing) return
    const next = draft.trim().replace(/,/g, "")
    if (type === "number" && next !== "" && Number.isNaN(Number(next))) {
      setValidationError("Enter a valid number")
      return
    }
    if (valueProp === undefined) setInternalValue(next)
    onSave?.(next)
    onChange?.(next)
    refocusRef.current = true
    setEditing(false)
  }

  const cancel = () => {
    setDraft(rawValue)
    setValidationError(undefined)
    refocusRef.current = true
    setEditing(false)
  }

  return (
    <div
      data-slot="editable-value"
      data-editing={editing}
      className={cn(editableValueVariants({ size }), "group", align === "right" ? "items-end" : "items-start", className)}
      onBlur={(event) => {
        if (!editing) return
        const nextFocus = event.relatedTarget as Node | null
        if (nextFocus && event.currentTarget.contains(nextFocus)) return
        save()
      }}
      {...props}
    >
      {editing ? (
        <div className="s02-pop-in flex min-w-0 flex-col gap-1.5">
          <div className="flex min-h-11 min-w-48 items-center rounded-lg border border-border/35 bg-card transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] hover:bg-muted/40 motion-reduce:transition-none">
            {prefix ? (
              <span className="shrink-0 pl-3 font-dotmatrix text-xs text-muted-foreground select-none">{prefix}</span>
            ) : null}
            <Input
              id={id}
              autoFocus
              value={draft}
              inputMode={type === "number" ? "decimal" : undefined}
              aria-label={ariaLabel ?? "Edit value"}
              aria-invalid={validationError ? true : undefined}
              aria-describedby={validationError ? errorId : undefined}
              className={cn(
                "min-h-0 min-w-0 flex-1 rounded-none bg-transparent px-3 font-dotmatrix shadow-none ring-0 hover:bg-transparent focus-visible:bg-transparent focus-visible:shadow-none focus-visible:ring-0 aria-invalid:ring-0 aria-invalid:focus-visible:shadow-none",
                prefix ? "pl-1.5" : null,
                suffix ? "pr-1.5" : null,
                inputClassName
              )}
              onChange={(event) => {
                setDraft(event.target.value)
                if (validationError) setValidationError(undefined)
              }}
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
            {suffix ? (
              <span className="shrink-0 pr-3 font-dotmatrix text-xs text-muted-foreground select-none">{suffix}</span>
            ) : null}
          </div>
          <div
            data-slot="editable-value-error"
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-250 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              validationError ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
            )}
          >
            <div className="min-h-0 overflow-hidden">
              {validationError ? (
                <p id={errorId} role="alert" className="s02-pop-in text-xs font-normal text-destructive">
                  {validationError}
                </p>
              ) : null}
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <Button type="button" size="sm" className="min-h-11" onMouseDown={(event) => event.preventDefault()} onClick={save}>
              Save
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="min-h-11 text-muted-foreground hover:text-foreground"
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
          data-slot="editable-value-trigger"
          disabled={disabled}
          aria-disabled={readOnly || undefined}
          aria-label={editLabel}
          className={cn(editableValueTriggerVariants({ size }), align === "right" ? "flex-row-reverse text-right" : null)}
          onClick={startEdit}
        >
          {prefix ? <span className="shrink-0 text-xs text-muted-foreground">{prefix}</span> : null}
          <span
            key={rawValue ? displayValue : placeholder}
            className={cn("s02-pop-in inline-block min-w-0", !rawValue ? "text-muted-foreground" : null)}
          >
            {rawValue ? displayValue : placeholder}
          </span>
          {suffix ? <span className="shrink-0 text-xs text-muted-foreground">{suffix}</span> : null}
          <PencilSimple
            size={16}
            weight="light"
            aria-hidden
            className="shrink-0 text-muted-foreground opacity-60 transition-opacity duration-200 ease-[var(--ease-snappy)] group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none"
          />
        </button>
      )}
    </div>
  )
}

export { EditableValue }
