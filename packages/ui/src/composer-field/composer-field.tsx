import * as React from "react"

import { cn } from "@kumi/utils"

import { Textarea } from "../textarea/textarea"
import { composerFieldVariants, type ComposerFieldVariantProps } from "./composer-field.variants"
import type { ComposerFieldProps } from "./composer-field.types"

function ComposerField({
  value,
  defaultValue = "",
  onValueChange,
  onSubmit,
  label = "Message",
  placeholder = "Type a message…",
  disabled = false,
  readOnly = false,
  maxLength,
  maxRows = 8,
  enterToSend = true,
  hideCounter = false,
  autoFocus = false,
  name,
  id,
  required = false,
  className,
  variant,
  size,
}: ComposerFieldProps & ComposerFieldVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? generatedId
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal
  const lines = Math.max(1, current.split("\n").length)
  const rows = Math.min(lines, Math.max(1, maxRows))
  const showCounter = Boolean(maxLength && !hideCounter)

  function update(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function submit() {
    const text = current.trim()
    if (!text || disabled || readOnly) return
    onSubmit?.(text)
    update("")
  }

  return (
    <div data-slot="composer-field" data-lines={rows} className="w-full min-w-0">
      <label htmlFor={fieldId} className="sr-only">
        {label}
      </label>
      <Textarea
        id={fieldId}
        name={name}
        value={current}
        onChange={(event) => update(event.target.value)}
        onKeyDown={(event) => {
          if (
            enterToSend &&
            event.key === "Enter" &&
            !event.shiftKey &&
            !event.nativeEvent.isComposing
          ) {
            event.preventDefault()
            submit()
          }
        }}
        placeholder={placeholder}
        disabled={disabled}
        readOnly={readOnly}
        maxLength={maxLength}
        required={required}
        autoFocus={autoFocus}
        rows={rows}
        aria-label={label}
        className={cn(composerFieldVariants({ variant, size }), className)}
      />
      {showCounter ? (
        <div
          data-slot="composer-field-counter"
          className={cn(
            "px-2.5 pb-0.5 text-right font-dotmatrix text-[0.65rem] tabular-nums transition-colors duration-150 ease-[var(--ease-snappy)]",
            maxLength !== undefined && current.length >= maxLength
              ? "text-destructive"
              : "text-muted-foreground"
          )}
        >
          {current.length}/{maxLength}
        </div>
      ) : null}
    </div>
  )
}

export { ComposerField }
