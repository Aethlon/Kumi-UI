import * as React from "react"
import {
  MicrophoneIcon as Microphone,
  PaperPlaneTiltIcon as PaperPlaneTilt,
  PaperclipIcon as Paperclip,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import type { QuickBarProps } from "./quick-bar.types"
import { quickBarVariants, type QuickBarVariantProps } from "./quick-bar.variants"

/**
 * Quick bar — the full-width chat dock: attach + field + mic + send in
 * one hairline bar. The densest/complete one-line compose variant.
 * Compare: quick-input (bare field), quick-editor (save/cancel edit).
 */
function QuickBar({
  value,
  defaultValue = "",
  onChange,
  onSend,
  onAttach,
  onMicToggle,
  placeholder = "Message…",
  label = "Message",
  id,
  disabled,
  className,
  variant,
  size,
}: QuickBarProps & QuickBarVariantProps) {
  const reactId = React.useId()
  const inputId = id ?? `quick-bar-${reactId.replace(/:/g, "")}`
  const [internal, setInternal] = React.useState(defaultValue)
  const [recording, setRecording] = React.useState(false)
  const text = value ?? internal

  function submit() {
    const clean = text.trim()
    if (!clean) return
    onSend?.(clean)
    if (value === undefined) setInternal("")
    onChange?.("")
  }

  function toggleMic() {
    const next = !recording
    setRecording(next)
    onMicToggle?.(next)
  }

  const showMic = onMicToggle !== undefined

  return (
    <div
      data-slot="quick-bar"
      data-recording={recording || undefined}
      className={cn(quickBarVariants({ variant, size }), className)}
    >
      {onAttach ? (
        <Button
          type="button"
          size="icon-sm"
          variant="ghost"
          disabled={disabled}
          aria-label="Attach a file"
          onClick={onAttach}
          className="size-11 shrink-0 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:size-7"
        >
          <Paperclip size={16} weight="light" aria-hidden />
        </Button>
      ) : null}

      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>
      <Input
        id={inputId}
        value={text}
        disabled={disabled}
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
        className="min-w-0 flex-1 bg-transparent shadow-none hover:bg-transparent focus-visible:bg-transparent focus-visible:shadow-none"
      />

      {showMic ? (
        <Button
          type="button"
          size="icon-sm"
          variant={recording ? "destructive" : "ghost"}
          disabled={disabled}
          aria-pressed={recording}
          aria-label={recording ? "Stop voice input" : "Start voice input"}
          onClick={toggleMic}
          className="relative size-11 shrink-0 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:size-7"
        >
          <Microphone size={16} weight="light" aria-hidden />
          {recording ? (
            <span aria-hidden className="s02-breathe absolute top-1 right-1 size-1.5 rounded-full bg-rx-rose" />
          ) : null}
        </Button>
      ) : null}
      <span aria-live="polite" className="sr-only">
        {recording ? "Recording" : ""}
      </span>

      <Button
        type="button"
        size="icon-sm"
        disabled={disabled || !text.trim()}
        aria-label="Send message"
        onClick={submit}
        className="size-11 shrink-0 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:transition-none sm:size-7"
      >
        <PaperPlaneTilt size={16} weight="light" aria-hidden />
      </Button>
    </div>
  )
}

export { QuickBar }
