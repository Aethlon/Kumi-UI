import { cn } from "@kumi/utils"

import { composerBarVariants, type ComposerBarVariantProps } from "./composer-bar.variants"
import type { ComposerBarProps } from "./composer-bar.types"

function ComposerBar({
  className,
  variant,
  density,
  attachments,
  leadingActions,
  trailingActions,
  footer,
  disabled = false,
  streaming = false,
  children,
  ...props
}: ComposerBarProps & ComposerBarVariantProps) {
  const showActions = Boolean(leadingActions || trailingActions)

  return (
    <div
      data-slot="composer-bar"
      data-state={streaming ? "streaming" : "idle"}
      data-disabled={disabled || undefined}
      aria-busy={streaming || undefined}
      aria-disabled={disabled || undefined}
      className={cn(
        composerBarVariants({ variant, density }),
        disabled && "opacity-60",
        className
      )}
      {...props}
    >
      <div
        aria-hidden={!attachments || undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-250 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          attachments ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {attachments ? <div className="s02-reveal px-1 pt-1 pb-2">{attachments}</div> : null}
        </div>
      </div>
      {children ? <div className="min-w-0">{children}</div> : null}
      <div
        aria-hidden={!showActions || undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-250 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          showActions ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {showActions ? (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 px-1 pt-1">
              {leadingActions ? <div className="min-w-0">{leadingActions}</div> : null}
              {trailingActions ? (
                <div className="ml-auto flex shrink-0 items-center gap-1.5">{trailingActions}</div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
      {footer}
    </div>
  )
}

export { ComposerBar }
