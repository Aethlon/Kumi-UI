import * as React from "react"
import { MicrophoneIcon as Microphone, PaperclipIcon as Paperclip } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { IconButton } from "../icon-button/icon-button"
import { SendButton } from "../send-button/send-button"
import { composerActionsVariants, type ComposerActionsVariantProps } from "./composer-actions.variants"
import type { ComposerActionsProps } from "./composer-actions.types"

function ComposerActions({
  onAttach,
  onMic,
  micPressed,
  onMicPressChange,
  onSubmit,
  onStop,
  streaming = false,
  canSend,
  disabled = false,
  showSend = true,
  attachLabel = "Attach a file",
  micLabel = "Voice input",
  children,
  trailingActions,
  className,
  variant,
  size,
}: ComposerActionsProps & ComposerActionsVariantProps) {
  const [internalMic, setInternalMic] = React.useState(false)
  const micActive = micPressed ?? internalMic
  const small = size === "sm"
  /* 44px touch targets on small screens, tighter desktop rhythm. */
  const iconClass = small ? "size-11 shrink-0 active:scale-[0.98] sm:size-8" : "size-11 shrink-0 active:scale-[0.98] sm:size-9"

  function toggleMic() {
    const next = !micActive
    if (micPressed === undefined) setInternalMic(next)
    onMicPressChange?.(next)
    onMic?.()
  }

  return (
    <div
      data-slot="composer-actions"
      data-state={streaming ? "streaming" : "idle"}
      aria-busy={streaming || undefined}
      className={cn(composerActionsVariants({ variant, size }), className)}
    >
      {onAttach ? (
        <IconButton
          label={attachLabel}
          icon={<Paperclip size={16} weight="light" />}
          onClick={onAttach}
          disabled={disabled}
          className={iconClass}
        />
      ) : null}
      {onMic ? (
        <IconButton
          label={micLabel}
          icon={
            <span className="relative inline-flex">
              <Microphone size={16} weight="light" />
              {micActive ? (
                <span
                  aria-hidden
                  className="absolute -top-1 -right-1 size-1.5 rounded-full bg-brand transition-[opacity,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                />
              ) : null}
            </span>
          }
          onClick={toggleMic}
          pressed={micActive}
          disabled={disabled}
          className={cn(iconClass, micActive && "bg-accent text-foreground")}
        />
      ) : null}
      {children ? <div className="flex min-w-0 items-center gap-1.5">{children}</div> : null}
      <div className="ml-auto flex shrink-0 items-center gap-1.5">
        {trailingActions}
        {showSend ? (
          <SendButton
            state={streaming ? "stop" : "send"}
            onSend={onSubmit}
            onStop={onStop}
            disabled={disabled || canSend === false}
            className={iconClass}
          />
        ) : null}
      </div>
    </div>
  )
}

export { ComposerActions }
