import * as React from "react"
import { CheckIcon as Check, XIcon as X } from "@kumi/icons"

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
  const [savedTick, setSavedTick] = React.useState(0)
  const text = value ?? internal
  const hasText = text.trim().length > 0

  function save() {
    const clean = text.trim()
    if (!clean) return
    if (value === undefined) setInternal(clean)
    setSavedTick((tick) => tick + 1)
    onSave?.(clean)
  }

  function cancel() {
    if (value === undefined) setInternal(defaultValue)
    setSavedTick(0)
    onCancel?.()
  }

  return (
    <div
      data-slot="quick-editor"
      data-ready={hasText || undefined}
      data-saved={savedTick > 0 || undefined}
      className={cn(quickEditorVariants({ variant, size }), className)}
    >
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
          setSavedTick(0)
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
        className="shrink-0 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] max-sm:min-h-11 max-sm:min-w-11"
      >
        <X size={15} weight="light" aria-hidden />
      </Button>
      <Button
        type="button"
        size="icon-sm"
        disabled={disabled || !text.trim()}
        aria-label="Save"
        onClick={save}
        className={cn(
          "shrink-0 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] max-sm:min-h-11 max-sm:min-w-11",
          hasText && !disabled && "text-brand",
        )}
      >
        <span key={savedTick} aria-hidden className={cn("flex", savedTick > 0 && "s02-check-pop")}>
          <Check size={15} weight="light" className={cn("transition-colors duration-200 ease-[var(--ease-snappy)]", hasText && "text-brand")} />
        </span>
      </Button>
      <div
        data-reveal="saved"
        aria-hidden={savedTick === 0}
        className={cn(
          "grid basis-full transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          savedTick > 0 ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <p
            role="status"
            className="flex min-w-0 items-center gap-1.5 px-1.5 pt-1 font-dotmatrix text-[0.7rem] text-muted-foreground"
          >
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-emerald" />
            <span className="truncate">SAVED · {text.trim()}</span>
          </p>
        </div>
      </div>
    </div>
  )
}

export { QuickEditor }
