import { PaperclipIcon as Paperclip } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { attachmentButtonVariants, type AttachmentButtonVariantProps } from "./attachment-button.variants"
import type { AttachmentButtonProps } from "./attachment-button.types"

/*
 * AttachmentButton — the composer's attach affordance. Shows the running
 * attachment count as a dotmatrix badge and disables itself at capacity.
 */
function AttachmentButton({
  label = "Attach",
  count = 0,
  maxCount,
  disabled = false,
  onAttach,
  variant,
  size,
  className,
  type = "button",
  "aria-label": ariaLabel,
  ...props
}: AttachmentButtonProps & AttachmentButtonVariantProps) {
  const atCapacity = maxCount !== undefined && count >= maxCount
  const isDisabled = disabled || atCapacity
  const countLabel =
    maxCount !== undefined ? `${count} of ${maxCount} attachments` : `${count} attachment${count === 1 ? "" : "s"}`

  return (
    <span
      data-slot="attachment-button"
      data-at-capacity={atCapacity || undefined}
      className={cn("relative inline-flex", attachmentButtonVariants({ variant, size }))}
    >
      <Button
        type={type}
        variant={variant === "quiet" ? "ghost" : "outline"}
        size={size === "sm" ? "sm" : "default"}
        disabled={isDisabled}
        aria-disabled={isDisabled || undefined}
        aria-label={ariaLabel ?? (count > 0 ? `${label} file, ${countLabel}` : `Attach file`)}
        data-count={count}
        data-at-capacity={atCapacity || undefined}
        onClick={onAttach}
        className={cn(
          "min-h-11 rounded-lg border-border/35",
          size === "sm" ? "sm:min-h-7" : "sm:min-h-8",
          className
        )}
        {...props}
      >
        <Paperclip data-icon="inline-start" aria-hidden />
        {label}
        {count > 0 ? (
          <Badge
            key={count}
            variant="secondary"
            aria-label={countLabel}
            className={cn(
              "s02-pop-in ml-1 h-5 min-w-5 px-1 font-dotmatrix text-brand tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              atCapacity && "text-rx-rose"
            )}
          >
            {count}
          </Badge>
        ) : null}
      </Button>
      {atCapacity ? (
        <span role="status" className="sr-only">
          Attachment limit reached
        </span>
      ) : null}
    </span>
  )
}

export { AttachmentButton }
