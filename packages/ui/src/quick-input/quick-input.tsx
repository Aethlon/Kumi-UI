import * as React from "react"
import { ArrowUpIcon as ArrowUp } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import type { QuickInputProps } from "./quick-input.types"
import { quickInputVariants, type QuickInputVariantProps } from "./quick-input.variants"

/**
 * Quick input — the bare, borderless one-liner for quick replies and
 * inline prompts. Only affordance is the inset send arrow.
 * Compare: quick-editor (explicit save/cancel), quick-bar (chat dock).
 */
function QuickInput({
  value,
  defaultValue = "",
  onChange,
  onSend,
  onSubmit,
  placeholder = "Quick reply…",
  label = "Quick message",
  id,
  autoFocus,
  disabled,
  className,
  variant,
  size,
}: QuickInputProps & QuickInputVariantProps) {
  const reactId = React.useId()
  const inputId = id ?? `quick-input-${reactId.replace(/:/g, "")}`
  const [internal, setInternal] = React.useState(defaultValue)
  const text = value ?? internal
  const send = onSend ?? onSubmit

  function submit() {
    const clean = text.trim()
    if (!clean) return
    send?.(clean)
    if (value === undefined) setInternal("")
    onChange?.("")
  }

  return (
    <div data-slot="quick-input" data-ready={text.trim() ? true : undefined} className={cn(quickInputVariants({ variant, size }), className)}>
      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>
      <Input
        id={inputId}
        value={text}
        disabled={disabled}
        autoFocus={autoFocus}
        enterKeyHint="send"
        autoComplete="off"
        placeholder={placeholder}
        onChange={(event) => {
          if (value === undefined) setInternal(event.target.value)
          onChange?.(event.target.value)
        }}
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.nativeEvent.isComposing) {
            event.preventDefault()
            submit()
          }
        }}
        className="min-w-0 flex-1 bg-transparent pr-12 shadow-none hover:bg-transparent focus-visible:bg-transparent focus-visible:shadow-none max-sm:min-h-11"
      />
      <Button
        type="button"
        size="icon-xs"
        disabled={disabled || !text.trim()}
        aria-label="Send quick message"
        onClick={submit}
        className={cn(
          "absolute right-1.5 shrink-0 transition-[opacity,transform,background-color,color] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] max-sm:min-h-11 max-sm:min-w-11",
          text.trim() ? "text-brand opacity-100 scale-100" : "opacity-40 scale-95",
        )}
      >
        <ArrowUp size={14} weight="light" aria-hidden />
      </Button>
    </div>
  )
}

export { QuickInput }
