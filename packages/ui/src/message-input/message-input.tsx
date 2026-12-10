import * as React from "react"

import { cn } from "@kumi/utils"

import { Input } from "../input/input"
import { SendButton } from "../send-button/send-button"
import { messageInputVariants, type MessageInputVariantProps } from "./message-input.variants"
import type { MessageInputProps } from "./message-input.types"

/*
 * MessageInput — the lean single-line DM field: shipped Input in a compact
 * bar with leading icon actions and a send button, form-submit on Enter.
 * Multiline threads belong to ChatInput; generic one-line entry (search,
 * quick-add) belongs to InputBar.
 */
function MessageInput({
  value,
  defaultValue = "",
  onValueChange,
  onSubmit,
  label = "Message",
  placeholder = "Message…",
  disabled = false,
  maxLength,
  leadingActions,
  trailingActions,
  showSend = true,
  autoFocus = false,
  name,
  id,
  className,
  variant,
  size,
}: MessageInputProps & MessageInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? generatedId
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal
  const hasText = current.trim().length > 0
  const bareInput = (variant ?? "default") === "default"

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
      data-slot="message-input"
      data-variant={variant ?? "default"}
      data-state={hasText ? "filled" : "empty"}
      className={cn(messageInputVariants({ variant, size }), disabled && "opacity-60", className)}
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
    >
      <label htmlFor={fieldId} className="sr-only">
        {label}
      </label>
      {leadingActions ? (
        <div className="flex shrink-0 items-center gap-1">{leadingActions}</div>
      ) : null}
      <Input
        id={fieldId}
        name={name}
        value={current}
        onChange={(event) => update(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" && event.nativeEvent.isComposing) {
            event.preventDefault()
          }
        }}
        placeholder={placeholder}
        aria-label={label}
        disabled={disabled}
        maxLength={maxLength}
        autoFocus={autoFocus}
        autoComplete="off"
        className={cn(
          "min-w-0 flex-1 max-sm:min-h-11",
          size === "sm" ? "min-h-8" : "min-h-9",
          bareInput &&
            "bg-transparent shadow-none hover:bg-transparent focus-visible:bg-transparent focus-visible:shadow-none"
        )}
      />
      {trailingActions ? (
        <div className="flex shrink-0 items-center gap-1">{trailingActions}</div>
      ) : null}
      {showSend ? (
        <SendButton
          onSend={submit}
          disabled={disabled || !hasText}
          className={cn("max-sm:size-11", size === "sm" ? "size-8 shrink-0" : "size-9 shrink-0")}
        />
      ) : null}
    </form>
  )
}

export { MessageInput }
