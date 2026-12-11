import * as React from "react"
import { MicrophoneIcon as Microphone, PaperclipIcon as Paperclip } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { AttachmentTray, type Attachment } from "../attachment-tray/attachment-tray"
import { ComposerFooterBar } from "../composer-footer-bar/composer-footer-bar"
import { IconButton } from "../icon-button/icon-button"
import { SendButton } from "../send-button/send-button"
import { Textarea } from "../textarea/textarea"
import { chatInputVariants, type ChatInputVariantProps } from "./chat-input.variants"
import type { ChatInputProps } from "./chat-input.types"

/*
 * ChatInput — the human-to-human chat composer: auto-growing field,
 * attachment tray, attach/mic actions, and a keyboard-hint footer, assembled
 * from shipped Textarea/IconButton/SendButton/AttachmentTray primitives.
 * Agent runs belong to PromptBar (streaming stop); one-off drafts belong
 * to ComposerBar compositions.
 */
function ChatInput({
  value,
  defaultValue = "",
  onValueChange,
  onSubmit,
  label = "Message",
  placeholder = "Message…",
  disabled = false,
  maxLength,
  attachments,
  defaultAttachments = [],
  onAttachmentsChange,
  onAttach,
  onMic,
  micPressed,
  onMicPressChange,
  leftActions,
  footer,
  autoFocus = false,
  name,
  id,
  className,
  variant,
}: ChatInputProps & ChatInputVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const fieldId = id ?? generatedId
  const [internal, setInternal] = React.useState(defaultValue)
  const [internalAttachments, setInternalAttachments] = React.useState<Attachment[]>(defaultAttachments)
  const [internalMic, setInternalMic] = React.useState(false)
  const current = value ?? internal
  const currentAttachments = attachments ?? internalAttachments
  const micActive = micPressed ?? internalMic
  const hasText = current.trim().length > 0
  const lines = Math.max(1, current.split("\n").length)
  const rows = Math.min(lines, 6)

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

  function removeAttachment(attachmentId: string) {
    const next = currentAttachments.filter((item) => item.id !== attachmentId)
    if (attachments === undefined) setInternalAttachments(next)
    onAttachmentsChange?.(next)
  }

  function toggleMic() {
    const next = !micActive
    if (micPressed === undefined) setInternalMic(next)
    onMicPressChange?.(next)
    onMic?.()
  }

  return (
    <div
      data-slot="chat-input"
      data-disabled={disabled || undefined}
      data-attachments={currentAttachments.length > 0 ? "open" : "closed"}
      className={cn(
        chatInputVariants({ variant }),
        disabled && "opacity-60",
        "pb-[max(0.5rem,env(safe-area-inset-bottom))]",
        className,
      )}
    >
      <div
        data-slot="chat-input-attachments"
        aria-hidden={currentAttachments.length === 0}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          currentAttachments.length > 0
            ? "[grid-template-rows:1fr] opacity-100"
            : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="px-1.5 pt-1 pb-2">
            <AttachmentTray attachments={currentAttachments} onRemove={removeAttachment} />
          </div>
        </div>
      </div>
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
            !event.shiftKey &&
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
        className="max-h-40 min-h-0 resize-none overflow-y-auto overscroll-contain bg-transparent px-2.5 pt-1.5 pb-2 text-sm font-normal text-foreground shadow-none outline-none hover:bg-transparent focus-visible:bg-transparent focus-visible:text-foreground focus-visible:shadow-none focus-visible:outline-none"
      />
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 px-1 pt-1">
        {onAttach ? (
          <IconButton
            label="Attach a file"
            icon={<Paperclip size={16} weight="light" />}
            onClick={onAttach}
            disabled={disabled}
            className="size-10 shrink-0 sm:size-9"
          />
        ) : null}
        {onMic ? (
          <IconButton
            label="Voice input"
            icon={<Microphone size={16} weight="light" />}
            onClick={toggleMic}
            pressed={micActive}
            disabled={disabled}
            className={cn("size-10 shrink-0 sm:size-9", micActive && "bg-accent text-foreground")}
          />
        ) : null}
        {leftActions ? <div className="min-w-0">{leftActions}</div> : null}
        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <SendButton onSend={submit} disabled={disabled || !hasText} className="size-10 sm:size-9" />
        </div>
      </div>
      {footer ?? (
        <ComposerFooterBar
          counter={maxLength ? current.length + "/" + maxLength : undefined}
        />
      )}
    </div>
  )
}

export { ChatInput }
