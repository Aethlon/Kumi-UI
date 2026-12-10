import * as React from "react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Textarea } from "../textarea/textarea"
import { commentBoxVariants, type CommentBoxVariantProps } from "./comment-box.variants"
import type { CommentBoxProps } from "./comment-box.types"

/*
 * CommentBox — the comment-drafting surface: a labelled multiline field in a
 * matte shell with a counter/hint meta line and Cancel/Submit actions.
 * Posting is Ctrl/Cmd+Enter (plain Enter stays a newline), which is the
 * inverse of the chat composers' Enter-to-send contract.
 */
function CommentBox({
  value,
  defaultValue = "",
  onValueChange,
  onSubmit,
  onCancel,
  label = "Comment",
  placeholder = "Write a comment…",
  submitLabel = "Comment",
  cancelLabel = "Cancel",
  disabled = false,
  maxLength,
  rows = 3,
  autoFocus = false,
  name,
  id,
  className,
  variant,
  size,
}: CommentBoxProps & CommentBoxVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? generatedId
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal
  const hasText = current.trim().length > 0
  const overLimit = maxLength !== undefined && current.length >= maxLength
  const buttonSize = size === "sm" ? "sm" : "default"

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

  function cancel() {
    if (disabled) return
    onCancel?.()
    update("")
  }

  return (
    <div
      data-slot="comment-box"
      data-disabled={disabled || undefined}
      data-state={hasText ? "ready" : "empty"}
      className={cn(commentBoxVariants({ variant, size }), disabled && "opacity-60", className)}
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
            (event.ctrlKey || event.metaKey) &&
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
        className="min-h-0 w-full resize-y overscroll-contain bg-transparent px-2.5 pt-1.5 pb-2 text-sm font-normal text-foreground shadow-none outline-none hover:bg-transparent focus-visible:bg-transparent focus-visible:text-foreground focus-visible:shadow-none focus-visible:outline-none"
      />
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-2.5 pt-1 pb-0.5">
        {maxLength ? (
          <span
            data-slot="comment-box-counter"
            data-state={overLimit ? "full" : "ok"}
            aria-live="polite"
            className={cn(
              "font-dotmatrix text-[0.65rem] tabular-nums transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              overLimit ? "text-destructive" : "text-muted-foreground"
            )}
          >
            {current.length}/{maxLength}
          </span>
        ) : (
          <span className="hidden font-dotmatrix text-[0.65rem] text-muted-foreground sm:inline">
            ctrl+enter to post
          </span>
        )}
        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          {onCancel ? (
            <Button
              type="button"
              variant="ghost"
              size={buttonSize}
              onClick={cancel}
              disabled={disabled}
            >
              {cancelLabel}
            </Button>
          ) : null}
          <Button
            type="button"
            size={buttonSize}
            onClick={submit}
            disabled={disabled || !hasText}
          >
            {submitLabel}
          </Button>
        </div>
      </div>
    </div>
  )
}

export { CommentBox }
