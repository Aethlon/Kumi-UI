import { PaperclipIcon as Paperclip } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { IconButton } from "../icon-button/icon-button"
import { SendButton } from "../send-button/send-button"
import { promptActionsVariants, type PromptActionsVariantProps } from "./prompt-actions.variants"
import type { PromptActionsProps } from "./prompt-actions.types"

/*
 * PromptActions — the prompt-specific sibling of ComposerActions: a
 * streaming-first row (context/mode controls, optional attach, then the
 * send↔stop morph). There is deliberately no mic contract here; generic
 * attach/mic/send rows belong to ComposerActions.
 */
function PromptActions({
  onSubmit,
  onStop,
  streaming = false,
  canSend,
  disabled = false,
  onAttach,
  attachLabel = "Attach a file",
  children,
  trailingActions,
  className,
  variant,
  size,
}: PromptActionsProps & PromptActionsVariantProps) {
  const iconClass = size === "sm" ? "size-11 sm:size-8" : "size-11 sm:size-9"

  return (
    <div
      data-slot="prompt-actions"
      data-state={streaming ? "streaming" : "idle"}
      aria-busy={streaming || undefined}
      className={cn(promptActionsVariants({ variant, size }), className)}
    >
      <span role="status" aria-live="polite" className="sr-only">
        {streaming ? "Agent running" : "Agent idle"}
      </span>
      {children ? <div className="flex min-w-0 items-center gap-1.5">{children}</div> : null}
      {onAttach ? (
        <IconButton
          label={attachLabel}
          icon={<Paperclip size={16} weight="light" />}
          onClick={onAttach}
          disabled={disabled}
          className={cn("shrink-0", iconClass)}
        />
      ) : null}
      <div className="ml-auto flex shrink-0 items-center gap-1.5">
        {trailingActions}
        <SendButton
          state={streaming ? "stop" : "send"}
          onSend={onSubmit}
          onStop={onStop}
          disabled={disabled || canSend === false}
          className={iconClass}
        />
      </div>
    </div>
  )
}

export { PromptActions }
