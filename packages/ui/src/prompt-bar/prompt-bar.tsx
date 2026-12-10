import { cn } from "@kumi/utils"

import { PromptComposer } from "../prompt-composer/prompt-composer"
import { promptBarVariants, type PromptBarVariantProps } from "./prompt-bar.variants"
import type { PromptBarProps } from "./prompt-bar.types"

/*
 * PromptBar — a prompt-specific preset over the shipped PromptComposer:
 * agent-console defaults (placeholder, streaming stop, footer hints) with
 * density variants, for surfaces that want the full prompt behaviour
 * without wiring PromptComposer slots by hand. Generic slot shells belong
 * to ComposerBar; human chat belongs to ChatInput.
 */
function PromptBar({
  value,
  defaultValue = "",
  onValueChange,
  onSubmit,
  placeholder = "Ask anything…",
  streaming = false,
  onStop,
  disabled = false,
  maxLength,
  attachments,
  leftActions,
  rightActions,
  footer,
  className,
  variant,
}: PromptBarProps & PromptBarVariantProps) {
  return (
    <div
      data-slot="prompt-bar"
      data-state={streaming ? "streaming" : "idle"}
      data-variant={variant ?? "default"}
      aria-busy={streaming || undefined}
      className="w-full min-w-0"
    >
      <PromptComposer
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        onSubmit={onSubmit}
        placeholder={placeholder}
        streaming={streaming}
        disabled={disabled}
        maxLength={maxLength}
        onStop={onStop}
        attachments={attachments}
        leftActions={leftActions}
        rightActions={rightActions}
        footer={footer}
        className={cn(promptBarVariants({ variant }), className)}
      />
    </div>
  )
}

export { PromptBar }
