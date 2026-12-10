import { cn } from "@kumi/utils"

import { PromptComposer } from "../prompt-composer/prompt-composer"
import { compactComposerVariants, type CompactComposerVariantProps } from "./compact-composer.variants"
import type { CompactComposerProps } from "./compact-composer.types"

function CompactComposer({
  className, variant, size, label = "Message", value, defaultValue,
  placeholder = "Type a message\u2026", disabled = false, maxLength = 500,
  attachments, onValueChange, onSubmit, id,
}: CompactComposerProps & CompactComposerVariantProps) {
  return (
    <div
      id={id}
      data-slot="compact-composer"
      data-state={disabled ? "disabled" : "idle"}
      data-disabled={disabled || undefined}
      className={cn(compactComposerVariants({ variant, size }), className)}
    >
      <div className="mb-1.5 flex min-w-0 items-center gap-1.5 px-0.5">
        <span className="truncate text-xs font-normal text-muted-foreground">{label}</span>
        <span className="ml-auto flex shrink-0 items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span
            aria-hidden
            className={cn(
              "size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              disabled ? "bg-muted-foreground/50" : "bg-rx-emerald",
            )}
          />
          {disabled ? "DISABLED" : "READY"}
        </span>
      </div>
      <PromptComposer
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        onSubmit={onSubmit}
        placeholder={placeholder}
        disabled={disabled}
        maxLength={maxLength}
        attachments={attachments}
        footer={<span className="truncate">ENTER SENDS \u00b7 SHIFT+ENTER NEW LINE</span>}
      />
    </div>
  )
}

export { CompactComposer }
