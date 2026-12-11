import * as React from "react"
import { MicrophoneIcon as Microphone, PaperclipIcon as Paperclip } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { SendButton } from "../send-button/send-button"
import { Textarea } from "../textarea/textarea"
import { quickComposerVariants, type QuickComposerVariantProps } from "./quick-composer.variants"
import type { QuickComposerProps } from "./quick-composer.types"

function QuickComposer({
  className, variant, size, value, defaultValue = "",
  placeholder = "Quick message\u2026", disabled = false, maxLength,
  onValueChange, onSubmit, onAttach, onVoiceToggle, id,
}: QuickComposerProps & QuickComposerVariantProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const [voice, setVoice] = React.useState(false)
  const current = value ?? internal
  const hasText = current.trim().length > 0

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

  function toggleVoice() {
    const next = !voice
    setVoice(next)
    onVoiceToggle?.(next)
  }

  return (
    <div id={id} data-slot="quick-composer" className={cn(quickComposerVariants({ variant, size }), className)}>
      <div className="flex min-w-0 items-center gap-1">
        {onAttach ? (
          <Button type="button" variant="ghost" size="icon-sm" aria-label="Attach a file" disabled={disabled} onClick={onAttach} className="shrink-0 text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] max-sm:min-h-11 max-sm:min-w-11">
            <Paperclip size={15} weight="light" aria-hidden />
          </Button>
        ) : null}
        <Button
          type="button" variant={voice ? "secondary" : "ghost"} size="icon-sm"
          aria-label={voice ? "Stop voice input" : "Start voice input"} aria-pressed={voice}
          disabled={disabled} onClick={toggleVoice}
          className={cn("shrink-0 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] max-sm:min-h-11 max-sm:min-w-11", !voice && "text-muted-foreground")}
        >
          <Microphone size={15} weight="light" aria-hidden />
        </Button>
        <Textarea
          value={current}
          onChange={(e) => update(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault()
              submit()
            }
          }}
          placeholder={placeholder}
          aria-label="Quick message"
          disabled={disabled}
          maxLength={maxLength}
          rows={1}
          className="min-h-9 min-w-0 flex-1 resize-none overflow-y-auto overscroll-contain bg-transparent py-1.5 shadow-none hover:bg-transparent focus-visible:bg-transparent focus-visible:shadow-none"
        />
        <SendButton onSend={submit} disabled={disabled || !hasText} className="size-9 shrink-0 max-sm:min-h-11 max-sm:min-w-11" />
      </div>
      <div
        data-voice-reveal={voice || undefined}
        aria-hidden={!voice}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          voice ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <p role="status" className="flex items-center gap-1.5 px-1.5 pt-1.5 font-dotmatrix text-[0.7rem] text-muted-foreground">
            <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full bg-brand", voice && "s02-breathe")} />
          LISTENING\u2026 TYPE OR TAP MIC TO STOP
          </p>
        </div>
      </div>
    </div>
  )
}

export { QuickComposer }
