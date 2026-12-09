import * as React from "react"

import { cn } from "@kumi/utils"

import { Kbd } from "../kbd/kbd"
import { SendButton } from "../send-button/send-button"
import { Textarea } from "../textarea/textarea"

function PromptComposer({
  value,
  defaultValue = "",
  onValueChange,
  onSubmit,
  placeholder = "Message the agent…",
  streaming = false,
  disabled = false,
  maxLength,
  onStop,
  attachments,
  leftActions,
  rightActions,
  footer,
  className,
}: {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onSubmit?: (value: string) => void
  placeholder?: string
  streaming?: boolean
  disabled?: boolean
  maxLength?: number
  onStop?: () => void
  attachments?: React.ReactNode
  leftActions?: React.ReactNode
  rightActions?: React.ReactNode
  footer?: React.ReactNode
  className?: string
}) {
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal
  const hasText = current.trim().length > 0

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
      data-slot="prompt-composer"
      data-state={streaming ? "streaming" : "idle"}
      aria-busy={streaming || undefined}
      className={cn(
        "group/composer w-full min-w-0 rounded-2xl bg-card p-2 shadow-[var(--shadow-card)] outline-none transition-shadow duration-200 ease-[var(--ease-smooth)] focus-within:shadow-[var(--shadow-card),0_0_0_2px_color-mix(in_srgb,var(--brand)_22%,transparent)]",
        disabled && "opacity-60",
        className
      )}
    >
      {attachments ? (
        <div className="s02-reveal px-1.5 pt-1 pb-2">{attachments}</div>
      ) : null}
      <Textarea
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
        aria-label="Prompt"
        disabled={disabled}
        maxLength={maxLength}
        rows={1}
        className="max-h-50 min-h-0 resize-none overflow-y-auto bg-transparent px-2.5 pt-1.5 pb-2 text-sm font-normal caret-brand text-foreground shadow-none outline-none placeholder:text-muted-foreground/70 hover:bg-transparent focus-visible:bg-transparent focus-visible:text-foreground focus-visible:shadow-none focus-visible:[background-size:0%_100%] focus-visible:placeholder:text-muted-foreground/70"
      />
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 px-1">
        {leftActions ? <div className="min-w-0">{leftActions}</div> : null}
        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          {rightActions}
          <SendButton
            state={streaming ? "stop" : "send"}
            onSend={submit}
            onStop={onStop}
            disabled={disabled || !hasText}
            className="size-10 sm:size-9"
          />
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 px-2.5 pt-2 pb-0.5 font-dotmatrix text-[0.7rem] text-muted-foreground">
        {footer ?? (
          <>
            <span className="flex min-w-0 items-center gap-1.5">
              <Kbd className="px-1 py-0 text-[0.65rem]">↵</Kbd>
              <span className="truncate">send</span>
            </span>
            <span className="flex shrink-0 items-center gap-1.5">
              <Kbd className="px-1 py-0 text-[0.65rem]">⇧↵</Kbd>
              <span className="hidden truncate sm:inline">new line</span>
            </span>
          </>
        )}
      </div>
      {maxLength ? (
        <div
          data-slot="prompt-composer-counter"
          className={cn(
            "px-2.5 pb-0.5 text-right font-dotmatrix text-[0.65rem] tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)]",
            current.length >= maxLength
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

export { PromptComposer }
