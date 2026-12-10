import * as React from "react"
import { Check, X } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import type { QuickEditorProps } from "./quick-editor.types"
import { quickEditorVariants, type QuickEditorVariantProps } from "./quick-editor.variants"

/**
 * Quick editor — the bordered, explicit Save/Cancel one-liner for
 * editing a short value in place (titles, names, notes).
 * Compare: quick-input (bare send field), quick-bar (full chat dock).
 */
function QuickEditor({
  value,
  defaultValue = "",
  onChange,
  onSave,
  onCancel,
  label,
  placeholder = "Type and save…",
  id,
  autoFocus,
  disabled,
  className,
  variant,
  size,
}: QuickEditorProps & QuickEditorVariantProps) {
  const reactId = React.useId()
  const inputId = id ?? `quick-editor-${reactId.replace(/:/g, "")}`
  const [internal, setInternal] = React.useState(defaultValue)
  const text = value ?? internal

  function save() {
    const clean = text.trim()
    if (!clean) return
    if (value === undefined) setInternal(clean)
    onSave?.(clean)
  }

  function cancel() {
    if (value === undefined) setInternal(defaultValue)
    onCancel?.()
  }

  return (
    <div data-slot="quick-editor" className={cn(quickEditorVariants({ variant, size }), className)}>
      {label ? (
        <label
          htmlFor={inputId}
          className="shrink-0 pl-1.5 font-normal whitespace-nowrap text-muted-foreground"
        >
          {label}
        </label>
      ) : null}
      <Input
        id={inputId}
        value={text}
        disabled={disabled}
        autoFocus={autoFocus}
        placeholder={placeholder}
        aria-label={label ? undefined : "Quick edit"}
        onChange={(event) => {
          if (value === undefined) setInternal(event.target.value)
          onChange?.(event.target.value)
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.nativeEvent.isComposing) {
            event.preventDefault()
            save()
          }
          if (event.key === "Escape") {
            event.preventDefault()
            cancel()
          }
        }}
        className="min-w-0 flex-1 bg-transparent hover:bg-transparent focus-visible:bg-transparent focus-visible:shadow-none"
      />
      <Button
        type="button"
        size="icon-sm"
        variant="ghost"
        disabled={disabled}
        aria-label="Cancel editing"
        onClick={cancel}
      >
        <X size={15} weight="light" aria-hidden />
      </Button>
      <Button
        type="button"
        size="icon-sm"
        disabled={disabled || !text.trim()}
        aria-label="Save"
        onClick={save}
        className="shrink-0"
      >
        <Check size={15} weight="light" aria-hidden />
      </Button>
    </div>
  )
}

export { QuickEditor }
