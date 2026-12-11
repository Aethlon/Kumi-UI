import * as React from "react"
import { PaperclipIcon as Paperclip, PaperPlaneTiltIcon as PaperPlaneTilt } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { IconButton } from "../icon-button/icon-button"
import { Input } from "../input/input"
import { chatInputBarVariants, type ChatInputBarVariantProps } from "./chat-input-bar.variants"
import type { ChatInputBarProps } from "./chat-input-bar.types"

function ChatInputBar({
  value,
  defaultValue,
  onValueChange,
  onSubmit,
  placeholder = "Message",
  maxLength,
  showAttach = true,
  attachLabel = "Attach file",
  onAttach,
  inputLabel = "Message",
  sendLabel = "Send message",
  variant,
  size,
  className,
  disabled,
  sendDisabled,
  ...props
}: ChatInputBarProps & ChatInputBarVariantProps) {
  const [internal, setInternal] = React.useState(defaultValue ?? "")
  const text = value ?? internal
  const canSend = !disabled && !sendDisabled && text.trim().length > 0

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setInternal(event.target.value)
    onValueChange?.(event.target.value)
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed || disabled || sendDisabled) return
    onSubmit?.(trimmed)
    if (value === undefined) setInternal("")
    onValueChange?.("")
  }

  return (
    <form
      data-slot="chat-input-bar"
      data-can-send={canSend || undefined}
      className={cn(chatInputBarVariants({ variant, size }), className)}
      onSubmit={handleSubmit}
      {...props}
    >
      {showAttach ? (
        <IconButton
          label={attachLabel}
          type="button"
          variant="ghost"
          size="icon"
          icon={<Paperclip size={16} weight="light" aria-hidden />}
          onClick={onAttach}
          disabled={disabled}
          className="shrink-0 text-muted-foreground"
        />
      ) : null}
      <Input
        aria-label={inputLabel}
        value={text}
        onChange={handleChange}
        placeholder={placeholder}
        maxLength={maxLength}
        disabled={disabled}
        className="min-w-0 flex-1"
      />
      <Button
        type="submit"
        size="icon"
        aria-label={sendLabel}
        disabled={!canSend}
        className="shrink-0"
      >
        <PaperPlaneTilt size={16} weight="light" aria-hidden />
      </Button>
    </form>
  )
}

export { ChatInputBar }
