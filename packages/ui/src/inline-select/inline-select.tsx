import * as React from "react"
import { CaretDown } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Label } from "../label/label"
import { inlineSelectTriggerVariants, inlineSelectVariants, type InlineSelectVariantProps } from "./inline-select.variants"
import type { InlineSelectProps } from "./inline-select.types"

function normalize(option: string | { value: string; label: string }): { value: string; label: string } {
  return typeof option === "string" ? { value: option, label: option } : option
}

function InlineSelect({
  className,
  selectClassName,
  label,
  value: valueProp,
  defaultValue = "",
  options,
  placeholder = "Select…",
  onSave,
  onChange,
  disabled = false,
  readOnly = false,
  size = "default",
  id: idProp,
  ...props
}: InlineSelectProps & InlineSelectVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const [internalValue, setInternalValue] = React.useState(String(defaultValue))
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState("")
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const refocusRef = React.useRef(false)

  const value = valueProp === undefined ? internalValue : String(valueProp)
  const normalized = React.useMemo(() => options.map(normalize), [options])
  const selected = normalized.find((option) => option.value === value)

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
      data-slot="inline-select"
      className={cn(inlineSelectVariants({ size }), className)}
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
          <select
            id={id}
            autoFocus
            value={draft}
            aria-label={label ? undefined : "Select value"}
            className={cn(
              "min-h-9 min-w-0 flex-1 cursor-pointer rounded-lg border border-border/35 bg-card px-3 text-sm font-normal text-foreground outline-none transition-[background-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/40 focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 [&>option]:bg-popover [&>option]:text-foreground",
              selectClassName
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
          >
            <option value="" disabled hidden>
              {placeholder}
            </option>
            {normalized.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <Button type="button" size="sm" className="shrink-0" onMouseDown={(event) => event.preventDefault()} onClick={save}>
            Save
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="shrink-0 text-muted-foreground hover:text-foreground"
            onMouseDown={(event) => event.preventDefault()}
            onClick={cancel}
          >
            Cancel
          </Button>
        </div>
      ) : (
        <button
          ref={triggerRef}
          id={id}
          type="button"
          data-slot="inline-select-trigger"
          disabled={disabled}
          aria-disabled={readOnly || undefined}
          aria-label={label ? label + ": " + (selected ? selected.label : placeholder) : "Select value"}
          className={cn(inlineSelectTriggerVariants({ size }))}
          onClick={startEdit}
        >
          <span className={cn("min-w-0 truncate", !selected ? "text-muted-foreground" : null)}>
            {selected ? selected.label : placeholder}
          </span>
          <CaretDown size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
        </button>
      )}
    </div>
  )
}

export { InlineSelect }
