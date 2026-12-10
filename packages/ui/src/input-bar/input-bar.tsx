import * as React from "react"

import { SearchIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { SendButton } from "../send-button/send-button"
import { inputBarVariants, type InputBarVariantProps } from "./input-bar.variants"
import type { InputBarProps } from "./input-bar.types"

/*
 * InputBar — a single-line entry bar (search, quick-add, filter) built on
 * the shipped Input: form semantics give Enter-to-submit for free, leading/
 * trailing slots host icons, and the `search` variant seeds a search glyph.
 * Conversational surfaces belong to ChatInput/MessageInput instead.
 */
function InputBar({
  value,
  defaultValue = "",
  onValueChange,
  onSubmit,
  label = "Input",
  placeholder,
  disabled = false,
  name,
  id,
  type = "text",
  leading,
  trailing,
  showSubmit,
  autoFocus = false,
  className,
  variant,
  size,
}: InputBarProps & InputBarVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? generatedId
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal
  const hasText = current.trim().length > 0
  const renderSubmit = showSubmit ?? onSubmit !== undefined
  const inputType = variant === "search" && type === "text" ? "search" : type
  const resolvedPlaceholder =
    placeholder ?? (variant === "search" ? "Search…" : "Type something…")
  const leadingSlot =
    leading ??
    (variant === "search" ? (
      <span aria-hidden className="flex shrink-0 items-center pl-1 text-muted-foreground">
        <SearchIcon size={16} />
      </span>
    ) : null)
  const bareInput = variant !== "inline"
  const sizeClass =
    size === "sm" ? "min-h-7" : size === "lg" ? "min-h-10" : "min-h-8"

  function update(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function submit() {
    const text = current.trim()
    if (!text || disabled) return
    onSubmit?.(text)
    update("")
  }

  return (
    <form
      data-slot="input-bar"
      data-variant={variant ?? "default"}
      data-state={hasText ? "filled" : "empty"}
      className={cn(inputBarVariants({ variant, size }), disabled && "opacity-60", className)}
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
    >
      <label htmlFor={fieldId} className="sr-only">
        {label}
      </label>
      {leadingSlot ? <div className="flex shrink-0 items-center">{leadingSlot}</div> : null}
      <Input
        id={fieldId}
        name={name}
        type={inputType}
        value={current}
        onChange={(event) => update(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && event.nativeEvent.isComposing) {
            event.preventDefault()
          }
        }}
        placeholder={resolvedPlaceholder}
        aria-label={label}
        disabled={disabled}
        autoFocus={autoFocus}
        autoComplete="off"
        className={cn(
          "min-w-0 flex-1 max-sm:min-h-11",
          sizeClass,
          bareInput &&
            "bg-transparent shadow-none hover:bg-transparent focus-visible:bg-transparent focus-visible:shadow-none"
        )}
      />
      {trailing ? (
        <div className="flex shrink-0 items-center gap-1.5">{trailing}</div>
      ) : null}
      {renderSubmit ? (
        <SendButton
          onSend={submit}
          disabled={disabled || !hasText}
          className={cn("max-sm:size-11", size === "sm" ? "size-8" : "size-9 shrink-0")}
        />
      ) : null}
    </form>
  )
}

export { InputBar }
