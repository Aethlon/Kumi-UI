import * as React from "react"

import { cn } from "@kumi/utils"

import { Textarea } from "../textarea/textarea"
import { promptFieldVariants, type PromptFieldVariantProps } from "./prompt-field.variants"
import type { PromptFieldProps } from "./prompt-field.types"

/*
 * PromptField — the prompt-specific sibling of ComposerField: prompt
 * labelling/placeholder defaults and a streaming state that blocks submit
 * (the surrounding PromptActions swaps send for stop). ComposerField is
 * the generic drafting field with counter/maxRows emphasis.
 */
function PromptField({
  value,
  defaultValue = "",
  onValueChange,
  onSubmit,
  label = "Prompt",
  placeholder = "Message the agent…",
  streaming = false,
  disabled = false,
  maxLength,
  maxRows = 10,
  autoFocus = false,
  name,
  id,
  className,
  variant,
  size,
}: PromptFieldProps & PromptFieldVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? generatedId
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal
  const lines = Math.max(1, current.split("\n").length)
  const rows = Math.min(lines, Math.max(1, maxRows))

  function update(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function submit() {
    const text = current.trim()
    if (!text || streaming || disabled) return
    onSubmit?.(text)
    update("")
  }

  return (
    <div
      data-slot="prompt-field"
      data-state={streaming ? "streaming" : "idle"}
      data-lines={rows}
      aria-busy={streaming || undefined}
      className="w-full min-w-0 rounded-lg transition-[opacity,box-shadow] duration-150 ease-[var(--ease-snappy)] focus-within:shadow-[var(--shadow-modal),0_0_0_1px_color-mix(in_srgb,var(--foreground)_22%,transparent)] motion-reduce:transition-none"
    >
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
            event.key === "Enter" &&
            !event.shiftKey &&
            !event.nativeEvent.isComposing
          ) {
            event.preventDefault()
            submit()
          }
        }}
        placeholder={placeholder}
        aria-label={label}
        disabled={disabled}
        maxLength={maxLength}
        autoFocus={autoFocus}
        rows={rows}
        className={cn(promptFieldVariants({ variant, size }), className)}
      />
      {maxLength ? (
        <div
          data-slot="prompt-field-counter"
          className={cn(
            "px-2.5 pb-0.5 text-right font-dotmatrix text-[0.65rem] tabular-nums transition-colors duration-150 ease-[var(--ease-snappy)]",
            current.length >= maxLength ? "text-destructive" : "text-muted-foreground"
          )}
        >
          {current.length}/{maxLength}
        </div>
      ) : null}
    </div>
  )
}

export { PromptField }
