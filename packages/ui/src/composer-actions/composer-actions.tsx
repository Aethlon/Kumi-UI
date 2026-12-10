import * as React from "react"
import { Microphone, Paperclip } from "@phosphor-icons/react"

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
  const iconClass = small ? "size-9 sm:size-8" : "size-10 sm:size-9"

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
          className={cn("shrink-0", iconClass)}
        />
      ) : null}
      {onMic ? (
        <IconButton
          label={micLabel}
          icon={<Microphone size={16} weight="light" />}
          onClick={toggleMic}
          pressed={micActive}
          disabled={disabled}
          className={cn("shrink-0", iconClass, micActive && "bg-accent text-foreground")}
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
